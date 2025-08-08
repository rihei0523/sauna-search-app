import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import styled from 'styled-components';
import { v4 as uuidv4 } from 'uuid';
import { FormDefinition, FormSubmission, FormField } from '../types/formBuilder';
import { FormStorageService } from '../services/formStorage';
import { generateValidationSchema } from '../utils/schemaGenerator';
import { FieldRenderer } from './formBuilder/FieldRenderer';

interface FormViewerProps {
  formId?: string;
}

export const FormViewer: React.FC<FormViewerProps> = ({ formId }) => {
  const [form, setForm] = useState<FormDefinition | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { control, handleSubmit, formState: { errors }, reset } = useForm();

  // フィールドをレイアウトに基づいてレンダリング
  const renderFieldsWithLayout = () => {
    if (!form) return null;

    const rows: { [rowId: string]: FormField[] } = {};
    const singleFields: FormField[] = [];

    form.fields.forEach((field) => {
      // layoutプロパティがない場合のデフォルト値を設定
      const fieldWithLayout = {
        ...field,
        layout: field.layout || { width: 12 }
      };
      
      if (fieldWithLayout.layout?.rowId) {
        if (!rows[fieldWithLayout.layout.rowId]) {
          rows[fieldWithLayout.layout.rowId] = [];
        }
        rows[fieldWithLayout.layout.rowId].push(fieldWithLayout);
      } else {
        singleFields.push(fieldWithLayout);
      }
    });

    const result: React.ReactNode[] = [];
    let processedFields = new Set<string>();

    form.fields.forEach((field) => {
      // layoutプロパティがない場合のデフォルト値を設定
      const fieldWithLayout = {
        ...field,
        layout: field.layout || { width: 12 }
      };
      
      if (processedFields.has(fieldWithLayout.id)) return;

      if (fieldWithLayout.layout?.rowId && rows[fieldWithLayout.layout.rowId]) {
        // 横並びの行を描画
        const rowFields = rows[fieldWithLayout.layout.rowId];
        result.push(
          <FormRow key={fieldWithLayout.layout.rowId}>
            {rowFields.map((rowField) => {
              processedFields.add(rowField.id);
              return (
                <FormColumn key={rowField.id} $width={rowField.layout?.width || 12}>
                  <FieldGroup>
                    <FieldLabel>
                      {rowField.label}
                      {rowField.required && <RequiredMark>*</RequiredMark>}
                    </FieldLabel>
                    
                    <Controller
                      name={rowField.id}
                      control={control}
                      rules={validationRules[rowField.id]}
                      render={({ field: controllerField }) => (
                        <FieldRenderer
                          field={rowField}
                          value={controllerField.value}
                          onChange={controllerField.onChange}
                        />
                      )}
                    />
                    
                    {errors[rowField.id] && (
                      <ErrorMessage>
                        {errors[rowField.id]?.message as string}
                      </ErrorMessage>
                    )}
                  </FieldGroup>
                </FormColumn>
              );
            })}
          </FormRow>
        );
      } else {
        // 単独フィールドを描画
        processedFields.add(fieldWithLayout.id);
        result.push(
          <FieldGroup key={fieldWithLayout.id}>
            <FieldLabel>
              {fieldWithLayout.label}
              {fieldWithLayout.required && <RequiredMark>*</RequiredMark>}
            </FieldLabel>
            
            <Controller
              name={fieldWithLayout.id}
              control={control}
              rules={validationRules[fieldWithLayout.id]}
              render={({ field: controllerField }) => (
                <FieldRenderer
                  field={fieldWithLayout}
                  value={controllerField.value}
                  onChange={controllerField.onChange}
                />
              )}
            />
            
            {errors[fieldWithLayout.id] && (
              <ErrorMessage>
                {errors[fieldWithLayout.id]?.message as string}
              </ErrorMessage>
            )}
          </FieldGroup>
        );
      }
    });

    return result;
  };

  useEffect(() => {
    if (formId) {
      const loadedForm = FormStorageService.getForm(formId);
      setForm(loadedForm);
    } else {
      // デモ用：最初に保存されたフォームを表示
      const forms = FormStorageService.getAllForms();
      if (forms.length > 0) {
        setForm(forms[0]);
      }
    }
  }, [formId]);

  const onSubmit = async (data: any) => {
    if (!form) return;

    setIsLoading(true);
    
    try {
      const submission: FormSubmission = {
        id: uuidv4(),
        form_id: form.id,
        data,
        submitted_at: new Date().toISOString(),
        user_id: 'anonymous', // 実際のアプリでは認証されたユーザーIDを使用
      };

      FormStorageService.saveSubmission(submission);
      setIsSubmitted(true);
      reset();
    } catch (error) {
      alert('送信に失敗しました。もう一度お試しください。');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewSubmission = () => {
    setIsSubmitted(false);
    reset();
  };

  if (!form) {
    return (
      <ViewerContainer>
        <EmptyState>
          <EmptyIcon>📝</EmptyIcon>
          <EmptyTitle>フォームが見つかりません</EmptyTitle>
          <EmptyText>表示するフォームがありません。<br />フォームビルダーでフォームを作成してください。</EmptyText>
        </EmptyState>
      </ViewerContainer>
    );
  }

  if (isSubmitted) {
    return (
      <ViewerContainer>
        <SuccessState>
          <SuccessIcon>✅</SuccessIcon>
          <SuccessTitle>送信完了</SuccessTitle>
          <SuccessText>フォームの送信が完了しました。<br />ご回答ありがとうございました。</SuccessText>
          <NewSubmissionButton onClick={handleNewSubmission}>
            新しく回答する
          </NewSubmissionButton>
        </SuccessState>
      </ViewerContainer>
    );
  }

  const validationRules = generateValidationSchema(form);

  return (
    <ViewerContainer>
      <FormContainer>
        <FormHeader>
          <FormTitle>{form.name}</FormTitle>
          {form.description && (
            <FormDescription>{form.description}</FormDescription>
          )}
        </FormHeader>

        <Form onSubmit={handleSubmit(onSubmit)}>
          {renderFieldsWithLayout()}

          <SubmitSection>
            <SubmitButton type="submit" disabled={isLoading}>
              {isLoading ? '送信中...' : '送信する'}
            </SubmitButton>
          </SubmitSection>
        </Form>
      </FormContainer>
    </ViewerContainer>
  );
};

const ViewerContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const FormContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  max-width: 600px;
  width: 100%;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
`;

const FormHeader = styled.div`
  margin-bottom: 32px;
  text-align: center;
`;

const FormTitle = styled.h1`
  color: #333;
  font-size: 28px;
  margin: 0 0 8px 0;
`;

const FormDescription = styled.p`
  color: #666;
  font-size: 16px;
  line-height: 1.5;
  margin: 0;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FieldLabel = styled.label`
  font-weight: 600;
  color: #333;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const RequiredMark = styled.span`
  color: #e74c3c;
  font-size: 16px;
`;

const ErrorMessage = styled.div`
  color: #e74c3c;
  font-size: 12px;
  margin-top: 4px;
`;

const SubmitSection = styled.div`
  margin-top: 16px;
  text-align: center;
`;

const SubmitButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 14px 32px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover:not(:disabled) {
    background: #5a6fd8;
    transform: translateY(-2px);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  color: white;
`;

const EmptyIcon = styled.div`
  font-size: 64px;
  margin-bottom: 24px;
`;

const EmptyTitle = styled.h2`
  font-size: 24px;
  margin: 0 0 16px 0;
`;

const EmptyText = styled.p`
  font-size: 16px;
  line-height: 1.6;
  opacity: 0.9;
  margin: 0;
`;

const SuccessState = styled.div`
  text-align: center;
  color: white;
`;

const SuccessIcon = styled.div`
  font-size: 64px;
  margin-bottom: 24px;
`;

const SuccessTitle = styled.h2`
  font-size: 24px;
  margin: 0 0 16px 0;
`;

const SuccessText = styled.p`
  font-size: 16px;
  line-height: 1.6;
  opacity: 0.9;
  margin: 0 0 24px 0;
`;

const NewSubmissionButton = styled.button`
  background: white;
  color: #667eea;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const FormRow = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
`;

const FormColumn = styled.div<{ $width: number }>`
  flex: 0 0 ${props => (props.$width / 12) * 100}%;
  max-width: ${props => (props.$width / 12) * 100}%;
`;
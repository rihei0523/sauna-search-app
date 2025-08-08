import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useFormBuilderStore } from '../../stores/formBuilderStore';
import { FormStorageService } from '../../services/formStorage';

interface FormListModalProps {
  onClose: () => void;
}

export const FormListModal: React.FC<FormListModalProps> = ({ onClose }) => {
  const { savedForms, loadSavedForms, loadForm, createNewForm } = useFormBuilderStore();

  useEffect(() => {
    loadSavedForms();
  }, [loadSavedForms]);

  const handleFormSelect = (formId: string) => {
    loadForm(formId);
    onClose();
  };

  const handleNewForm = () => {
    const name = prompt('フォーム名を入力してください:', '新しいフォーム');
    if (name) {
      createNewForm(name);
      onClose();
    }
  };

  const handleDeleteForm = (formId: string, formName: string) => {
    if (confirm(`「${formName}」を削除しますか？この操作は取り消せません。`)) {
      FormStorageService.deleteForm(formId);
      loadSavedForms();
    }
  };

  const handleExportData = (formId: string) => {
    const csvData = FormStorageService.exportToCSV(formId);
    if (csvData) {
      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `form_data_${formId}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert('エクスポートするデータがありません');
    }
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={e => e.stopPropagation()}>
        <ModalHeader>
          <h2>📁 フォーム一覧</h2>
          <CloseButton onClick={onClose}>✕</CloseButton>
        </ModalHeader>

        <ActionBar>
          <NewFormButton onClick={handleNewForm}>
            ➕ 新しいフォーム
          </NewFormButton>
        </ActionBar>

        <FormList>
          {savedForms.length === 0 ? (
            <EmptyState>
              <EmptyIcon>📝</EmptyIcon>
              <EmptyText>保存されたフォームがありません</EmptyText>
            </EmptyState>
          ) : (
            savedForms.map((form) => {
              const submissionCount = FormStorageService.getFormSubmissions(form.id).length;
              
              return (
                <FormItem key={form.id}>
                  <FormInfo onClick={() => handleFormSelect(form.id)}>
                    <FormName>{form.name}</FormName>
                    <FormMeta>
                      <span>{form.fields.length}フィールド</span>
                      <span>•</span>
                      <span>{submissionCount}件の投稿</span>
                      <span>•</span>
                      <span>{new Date(form.updated_at).toLocaleDateString('ja-JP')}</span>
                    </FormMeta>
                    {form.description && (
                      <FormDescription>{form.description}</FormDescription>
                    )}
                  </FormInfo>
                  
                  <FormActions>
                    <ActionButton
                      onClick={() => handleExportData(form.id)}
                      title="CSVエクスポート"
                    >
                      📊
                    </ActionButton>
                    <ActionButton
                      onClick={() => handleDeleteForm(form.id, form.name)}
                      title="削除"
                      $danger
                    >
                      🗑️
                    </ActionButton>
                  </FormActions>
                </FormItem>
              );
            })
          )}
        </FormList>
      </ModalContent>
    </ModalOverlay>
  );
};

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  width: 90%;
  max-width: 700px;
  max-height: 80vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  
  h2 {
    margin: 0;
    color: #333;
    font-size: 24px;
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  
  &:hover {
    background: rgba(0, 0, 0, 0.1);
  }
`;

const ActionBar = styled.div`
  margin-bottom: 16px;
`;

const NewFormButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
  
  &:hover {
    background: #5a6fd8;
  }
`;

const FormList = styled.div`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  text-align: center;
`;

const EmptyIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

const EmptyText = styled.p`
  color: #666;
  font-size: 16px;
  margin: 0;
`;

const FormItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: #667eea;
    box-shadow: 0 2px 8px rgba(102, 126, 234, 0.1);
  }
`;

const FormInfo = styled.div`
  flex: 1;
  cursor: pointer;
`;

const FormName = styled.h3`
  margin: 0 0 4px 0;
  color: #333;
  font-size: 16px;
`;

const FormMeta = styled.div`
  font-size: 12px;
  color: #666;
  margin-bottom: 4px;
  
  span {
    margin: 0 4px;
  }
`;

const FormDescription = styled.p`
  margin: 4px 0 0 0;
  color: #666;
  font-size: 14px;
  line-height: 1.4;
`;

const FormActions = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionButton = styled.button<{ $danger?: boolean }>`
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  font-size: 16px;
  transition: background-color 0.2s ease;
  
  &:hover {
    background: ${props => props.$danger ? 'rgba(255, 0, 0, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
  }
`;
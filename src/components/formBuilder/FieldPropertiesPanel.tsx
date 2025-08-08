import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useFormBuilderStore } from '../../stores/formBuilderStore';
import { FormField, FieldOption } from '../../types/formBuilder';

export const FieldPropertiesPanel: React.FC = () => {
  const { selectedField, updateField, fields, groupFieldsInRow } = useFormBuilderStore();
  const [localField, setLocalField] = useState<FormField | null>(null);

  useEffect(() => {
    setLocalField(selectedField);
  }, [selectedField]);

  if (!selectedField || !localField) {
    return (
      <PanelContainer>
        <PanelHeader>
          <PanelTitle>⚙️ フィールド設定</PanelTitle>
        </PanelHeader>
        <EmptyState>
          <EmptyIcon>👆</EmptyIcon>
          <EmptyText>フィールドを選択してください</EmptyText>
        </EmptyState>
      </PanelContainer>
    );
  }

  const handleChange = (key: keyof FormField, value: any) => {
    const updatedField = { ...localField, [key]: value };
    setLocalField(updatedField);
    updateField(selectedField.id, { [key]: value });
  };

  const handleOptionChange = (index: number, key: keyof FieldOption, value: string) => {
    if (!localField.options) return;
    
    const updatedOptions = [...localField.options];
    updatedOptions[index] = { ...updatedOptions[index], [key]: value };
    
    handleChange('options', updatedOptions);
  };

  const addOption = () => {
    const currentOptions = localField.options || [];
    const newOption: FieldOption = {
      label: `選択肢 ${currentOptions.length + 1}`,
      value: `option${currentOptions.length + 1}`,
    };
    
    handleChange('options', [...currentOptions, newOption]);
  };

  const removeOption = (index: number) => {
    if (!localField.options) return;
    
    const updatedOptions = localField.options.filter((_, i) => i !== index);
    handleChange('options', updatedOptions);
  };

  const needsOptions = ['select', 'checkbox', 'radio'].includes(localField.type);

  return (
    <PanelContainer>
      <PanelHeader>
        <PanelTitle>⚙️ フィールド設定</PanelTitle>
        <FieldTypeBadge>{localField.type}</FieldTypeBadge>
      </PanelHeader>

      <FormGroup>
        <Label>ラベル</Label>
        <Input
          type="text"
          value={localField.label}
          onChange={(e) => handleChange('label', e.target.value)}
          placeholder="フィールドのラベル"
        />
      </FormGroup>

      <FormGroup>
        <Label>プレースホルダー</Label>
        <Input
          type="text"
          value={localField.placeholder || ''}
          onChange={(e) => handleChange('placeholder', e.target.value)}
          placeholder="入力のヒント"
        />
      </FormGroup>

      <FormGroup>
        <CheckboxLabel>
          <input
            type="checkbox"
            checked={localField.required}
            onChange={(e) => handleChange('required', e.target.checked)}
          />
          必須フィールド
        </CheckboxLabel>
      </FormGroup>

      <FormGroup>
        <Label>幅設定</Label>
        <WidthSelect
          value={localField.layout?.width || 12}
          onChange={(e) => handleChange('layout', {
            ...localField.layout,
            width: Number(e.target.value)
          })}
        >
          <option value={12}>全幅 (12/12)</option>
          <option value={6}>半分 (6/12)</option>
          <option value={4}>3分の1 (4/12)</option>
          <option value={3}>4分の1 (3/12)</option>
          <option value={2}>6分の1 (2/12)</option>
        </WidthSelect>
      </FormGroup>

      <FormGroup>
        <Label>レイアウト操作</Label>
        <LayoutActions>
          <LayoutButton
            onClick={() => {
              if (selectedField) {
                // 現在のフィールドと次のフィールドを横並びにする
                const currentIndex = fields.findIndex(f => f.id === selectedField.id);
                if (currentIndex >= 0 && currentIndex < fields.length - 1) {
                  const nextField = fields[currentIndex + 1];
                  groupFieldsInRow([selectedField.id, nextField.id]);
                }
              }
            }}
            disabled={!selectedField || fields.findIndex(f => f.id === selectedField?.id) >= fields.length - 1}
          >
            ➡️ 次と横並び
          </LayoutButton>
        </LayoutActions>
      </FormGroup>

      {needsOptions && (
        <FormGroup>
          <Label>選択肢</Label>
          <OptionsContainer>
            {(localField.options || []).map((option, index) => (
              <OptionItem key={index}>
                <OptionInput
                  type="text"
                  value={option.label}
                  onChange={(e) => handleOptionChange(index, 'label', e.target.value)}
                  placeholder="表示名"
                />
                <OptionInput
                  type="text"
                  value={option.value}
                  onChange={(e) => handleOptionChange(index, 'value', e.target.value)}
                  placeholder="値"
                />
                <RemoveButton
                  onClick={() => removeOption(index)}
                  type="button"
                >
                  ❌
                </RemoveButton>
              </OptionItem>
            ))}
            <AddButton onClick={addOption} type="button">
              ➕ 選択肢を追加
            </AddButton>
          </OptionsContainer>
        </FormGroup>
      )}

      {localField.type === 'number' && (
        <>
          <FormGroup>
            <Label>最小値</Label>
            <Input
              type="number"
              value={localField.validation?.min || ''}
              onChange={(e) => handleChange('validation', {
                ...localField.validation,
                min: e.target.value ? Number(e.target.value) : undefined
              })}
            />
          </FormGroup>

          <FormGroup>
            <Label>最大値</Label>
            <Input
              type="number"
              value={localField.validation?.max || ''}
              onChange={(e) => handleChange('validation', {
                ...localField.validation,
                max: e.target.value ? Number(e.target.value) : undefined
              })}
            />
          </FormGroup>
        </>
      )}
    </PanelContainer>
  );
};

const PanelContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  height: fit-content;
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`;

const PanelTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  color: #333;
`;

const FieldTypeBadge = styled.div`
  background: #667eea;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
`;

const EmptyIcon = styled.div`
  font-size: 32px;
  margin-bottom: 12px;
`;

const EmptyText = styled.p`
  color: #666;
  font-size: 14px;
  margin: 0;
`;

const FormGroup = styled.div`
  margin-bottom: 16px;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
  font-size: 14px;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  cursor: pointer;

  input {
    margin: 0;
  }
`;

const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const OptionItem = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const OptionInput = styled.input`
  flex: 1;
  padding: 6px 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 12px;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 12px;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: rgba(255, 0, 0, 0.1);
  }
`;

const AddButton = styled.button`
  background: #f8f9fa;
  border: 1px dashed #ddd;
  padding: 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  color: #666;
  transition: all 0.2s ease;

  &:hover {
    background: #e9ecef;
    border-color: #667eea;
    color: #667eea;
  }
`;

const WidthSelect = styled.select`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  background-color: white;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const LayoutActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const LayoutButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover:not(:disabled) {
    background: #5a6fd8;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;
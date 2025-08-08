import React from 'react';
import styled from 'styled-components';
import { FormField } from '../../types/formBuilder';

interface FieldRendererProps {
  field: FormField;
  isPreview?: boolean;
  value?: any;
  onChange?: (value: any) => void;
}

export const FieldRenderer: React.FC<FieldRendererProps> = ({ 
  field, 
  isPreview = false, 
  value, 
  onChange 
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  const renderField = () => {
    switch (field.type) {
      case 'text':
        return (
          <Input
            type="text"
            placeholder={field.placeholder || 'テキストを入力'}
            value={value || ''}
            onChange={handleChange}
            disabled={isPreview}
          />
        );

      case 'textarea':
        return (
          <TextArea
            placeholder={field.placeholder || '詳細を入力'}
            value={value || ''}
            onChange={handleChange}
            disabled={isPreview}
            rows={3}
          />
        );

      case 'number':
        return (
          <Input
            type="number"
            placeholder={field.placeholder || '数値を入力'}
            value={value || ''}
            onChange={handleChange}
            disabled={isPreview}
            min={field.validation?.min}
            max={field.validation?.max}
          />
        );

      case 'email':
        return (
          <Input
            type="email"
            placeholder={field.placeholder || 'example@email.com'}
            value={value || ''}
            onChange={handleChange}
            disabled={isPreview}
          />
        );

      case 'date':
        return (
          <Input
            type="date"
            value={value || ''}
            onChange={handleChange}
            disabled={isPreview}
          />
        );

      case 'select':
        return (
          <Select
            value={value || ''}
            onChange={handleChange}
            disabled={isPreview}
          >
            <option value="">選択してください</option>
            {field.options?.map((option, index) => (
              <option key={index} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        );

      case 'checkbox':
        return (
          <CheckboxContainer>
            {field.options?.map((option, index) => (
              <CheckboxItem key={index}>
                <input
                  type="checkbox"
                  id={`${field.id}-${index}`}
                  value={option.value}
                  disabled={isPreview}
                />
                <label htmlFor={`${field.id}-${index}`}>{option.label}</label>
              </CheckboxItem>
            ))}
          </CheckboxContainer>
        );

      case 'radio':
        return (
          <RadioContainer>
            {field.options?.map((option, index) => (
              <RadioItem key={index}>
                <input
                  type="radio"
                  id={`${field.id}-${index}`}
                  name={field.id}
                  value={option.value}
                  disabled={isPreview}
                />
                <label htmlFor={`${field.id}-${index}`}>{option.label}</label>
              </RadioItem>
            ))}
          </RadioContainer>
        );

      case 'file':
        return (
          <FileInput
            type="file"
            disabled={isPreview}
          />
        );

      default:
        return (
          <PlaceholderField>
            未対応のフィールドタイプ: {field.type}
          </PlaceholderField>
        );
    }
  };

  return (
    <FieldContainer>
      {renderField()}
    </FieldContainer>
  );
};

const FieldContainer = styled.div`
  width: 100%;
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

  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  resize: vertical;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`;

const Select = styled.select`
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

  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`;

const CheckboxContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CheckboxItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  input {
    margin: 0;
  }

  label {
    font-size: 14px;
    cursor: pointer;
  }
`;

const RadioContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const RadioItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  input {
    margin: 0;
  }

  label {
    font-size: 14px;
    cursor: pointer;
  }
`;

const FileInput = styled.input`
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;

  &:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }
`;

const PlaceholderField = styled.div`
  padding: 8px 12px;
  background-color: #f8f9fa;
  border: 1px solid #ddd;
  border-radius: 4px;
  color: #666;
  font-size: 14px;
  text-align: center;
`;
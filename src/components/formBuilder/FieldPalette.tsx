import React from 'react';
import { useDrag } from 'react-dnd';
import styled from 'styled-components';
import { FieldType } from '../../types/formBuilder';

interface FieldTypeDefinition {
  type: FieldType;
  label: string;
  icon: string;
  description: string;
}

const fieldTypes: FieldTypeDefinition[] = [
  { type: 'text', label: 'テキスト', icon: '📝', description: '短いテキスト入力' },
  { type: 'textarea', label: 'テキストエリア', icon: '📄', description: '長いテキスト入力' },
  { type: 'number', label: '数値', icon: '🔢', description: '数値のみ入力' },
  { type: 'email', label: 'メール', icon: '📧', description: 'メールアドレス' },
  { type: 'date', label: '日付', icon: '📅', description: '日付選択' },
  { type: 'select', label: '選択肢', icon: '📋', description: 'ドロップダウン選択' },
  { type: 'checkbox', label: 'チェックボックス', icon: '☑️', description: '複数選択可能' },
  { type: 'radio', label: 'ラジオボタン', icon: '🔘', description: '単一選択' },
  { type: 'file', label: 'ファイル', icon: '📎', description: 'ファイルアップロード' },
];

interface DraggableFieldTypeProps {
  fieldType: FieldTypeDefinition;
}

const DraggableFieldType: React.FC<DraggableFieldTypeProps> = ({ fieldType }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'FIELD_TYPE',
    item: { type: 'FIELD_TYPE', fieldType: fieldType.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <FieldTypeCard ref={drag as any} $isDragging={isDragging}>
      <FieldIcon>{fieldType.icon}</FieldIcon>
      <FieldInfo>
        <FieldLabel>{fieldType.label}</FieldLabel>
        <FieldDescription>{fieldType.description}</FieldDescription>
      </FieldInfo>
    </FieldTypeCard>
  );
};

export const FieldPalette: React.FC = () => {
  return (
    <PaletteContainer>
      <PaletteHeader>
        <PaletteTitle>🧰 フィールドパレット</PaletteTitle>
        <PaletteSubtitle>ドラッグしてフォームに追加</PaletteSubtitle>
      </PaletteHeader>
      
      <FieldTypeGrid>
        {fieldTypes.map((fieldType) => (
          <DraggableFieldType
            key={fieldType.type}
            fieldType={fieldType}
          />
        ))}
      </FieldTypeGrid>
    </PaletteContainer>
  );
};

const PaletteContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  height: fit-content;
`;

const PaletteHeader = styled.div`
  margin-bottom: 20px;
`;

const PaletteTitle = styled.h3`
  margin: 0 0 4px 0;
  font-size: 18px;
  color: #333;
`;

const PaletteSubtitle = styled.p`
  margin: 0;
  font-size: 14px;
  color: #666;
`;

const FieldTypeGrid = styled.div`
  display: grid;
  gap: 12px;
`;

const FieldTypeCard = styled.div<{ $isDragging: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f8f9fa;
  border: 2px solid transparent;
  border-radius: 8px;
  cursor: grab;
  transition: all 0.2s ease;
  opacity: ${props => props.$isDragging ? 0.5 : 1};

  &:hover {
    background: #e9ecef;
    border-color: #667eea;
    transform: translateY(-2px);
  }

  &:active {
    cursor: grabbing;
  }
`;

const FieldIcon = styled.div`
  font-size: 20px;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const FieldInfo = styled.div`
  flex: 1;
`;

const FieldLabel = styled.div`
  font-weight: 600;
  color: #333;
  font-size: 14px;
`;

const FieldDescription = styled.div`
  font-size: 12px;
  color: #666;
  margin-top: 2px;
`;
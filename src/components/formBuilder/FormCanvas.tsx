import React from 'react';
import { useDrop } from 'react-dnd';
import styled from 'styled-components';
import { useFormBuilderStore } from '../../stores/formBuilderStore';
import { DragItem, FieldType, FormField } from '../../types/formBuilder';
import { DraggableField } from './DraggableField';

export const FormCanvas: React.FC = () => {
  const { fields, addField } = useFormBuilderStore();

  // フィールドをレイアウトに基づいてグループ化
  const renderFieldsWithLayout = () => {
    const rows: { [rowId: string]: FormField[] } = {};
    const singleFields: FormField[] = [];

    fields.forEach((field, index) => {
      // layoutプロパティがない場合のデフォルト値を設定
      const fieldWithLayout = {
        ...field,
        layout: field.layout || { width: 12 }
      };
      
      if (fieldWithLayout.layout?.rowId) {
        if (!rows[fieldWithLayout.layout.rowId]) {
          rows[fieldWithLayout.layout.rowId] = [];
        }
        rows[fieldWithLayout.layout.rowId].push({ ...fieldWithLayout, originalIndex: index } as any);
      } else {
        singleFields.push({ ...fieldWithLayout, originalIndex: index } as any);
      }
    });

    const result: React.ReactNode[] = [];
    let processedIndices = new Set<number>();

    fields.forEach((field, index) => {
      if (processedIndices.has(index)) return;

      if (field.layout?.rowId && rows[field.layout.rowId]) {
        // 横並びの行を描画
        const rowFields = rows[field.layout.rowId];
        result.push(
          <FieldRow key={field.layout.rowId}>
            {rowFields.map((rowField) => {
              processedIndices.add((rowField as any).originalIndex);
              return (
                <FieldColumn 
                  key={rowField.id} 
                  $width={rowField.layout?.width || 12}
                >
                  <DraggableField
                    field={rowField}
                    index={(rowField as any).originalIndex}
                  />
                </FieldColumn>
              );
            })}
          </FieldRow>
        );
      } else {
        // 単独フィールドを描画
        processedIndices.add(index);
        result.push(
          <DraggableField
            key={field.id}
            field={field}
            index={index}
          />
        );
      }
    });

    return result;
  };

  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'FIELD_TYPE',
    drop: (item: DragItem) => {
      if (item.fieldType) {
        addField(item.fieldType as FieldType);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }));

  const isEmpty = fields.length === 0;
  const isActive = isOver && canDrop;

  return (
    <CanvasContainer ref={drop as any} $isActive={isActive} $isEmpty={isEmpty}>
      <CanvasHeader>
        <CanvasTitle>📋 フォームキャンバス</CanvasTitle>
        <CanvasSubtitle>
          {isEmpty 
            ? 'フィールドをドラッグしてフォームを作成' 
            : `${fields.length}個のフィールド`
          }
        </CanvasSubtitle>
      </CanvasHeader>

      <FieldsContainer>
        {isEmpty ? (
          <EmptyState $isActive={isActive}>
            <EmptyIcon>🎯</EmptyIcon>
            <EmptyText>
              左のパレットからフィールドをドラッグして<br />
              フォームを作成してください
            </EmptyText>
          </EmptyState>
        ) : (
          renderFieldsWithLayout()
        )}
      </FieldsContainer>

      {isActive && (
        <DropIndicator>
          <DropIcon>⬇️</DropIcon>
          <DropText>ここにドロップ</DropText>
        </DropIndicator>
      )}
    </CanvasContainer>
  );
};

const CanvasContainer = styled.div<{ $isActive: boolean; $isEmpty: boolean }>`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  min-height: 500px;
  position: relative;
  border: 2px dashed ${props => 
    props.$isActive ? '#667eea' : 
    props.$isEmpty ? '#e9ecef' : 'transparent'
  };
  transition: border-color 0.2s ease;
`;

const CanvasHeader = styled.div`
  margin-bottom: 20px;
`;

const CanvasTitle = styled.h3`
  margin: 0 0 4px 0;
  font-size: 18px;
  color: #333;
`;

const CanvasSubtitle = styled.p`
  margin: 0;
  font-size: 14px;
  color: #666;
`;

const FieldsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const EmptyState = styled.div<{ $isActive: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
  opacity: ${props => props.$isActive ? 0.5 : 1};
  transition: opacity 0.2s ease;
`;

const EmptyIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

const EmptyText = styled.p`
  color: #666;
  font-size: 16px;
  line-height: 1.5;
  margin: 0;
`;

const DropIndicator = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(102, 126, 234, 0.1);
  border: 2px dashed #667eea;
  border-radius: 12px;
  padding: 20px;
  pointer-events: none;
`;

const DropIcon = styled.div`
  font-size: 32px;
  margin-bottom: 8px;
`;

const DropText = styled.div`
  color: #667eea;
  font-weight: 600;
  font-size: 16px;
`;

const FieldRow = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
`;

const FieldColumn = styled.div<{ $width: number }>`
  flex: 0 0 ${props => (props.$width / 12) * 100}%;
  max-width: ${props => (props.$width / 12) * 100}%;
`;
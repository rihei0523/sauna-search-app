import React, { useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import styled from 'styled-components';
import { FormField } from '../../types/formBuilder';
import { useFormBuilderStore } from '../../stores/formBuilderStore';
import { FieldRenderer } from './FieldRenderer';

interface DraggableFieldProps {
  field: FormField;
  index: number;
}

interface DragItem {
  type: string;
  id: string;
  index: number;
}

export const DraggableField: React.FC<DraggableFieldProps> = ({ field, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { moveField, deleteField, selectField, selectedField, groupFieldsInRow, ungroupField } = useFormBuilderStore();

  const [{ handlerId }, drop] = useDrop<DragItem, void, { handlerId: string | symbol | null }>({
    accept: 'FIELD',
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId(),
      };
    },
    hover(item: DragItem, monitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset!.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      moveField(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: 'FIELD',
    item: () => {
      return { id: field.id, index, type: 'FIELD' };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));

  const isSelected = selectedField?.id === field.id;

  const handleFieldClick = () => {
    selectField(field);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteField(field.id);
  };

  const handleUngroupClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    ungroupField(field.id);
  };

  return (
    <FieldContainer
      ref={ref as any}
      $isDragging={isDragging}
      $isSelected={isSelected}
      onClick={handleFieldClick}
      data-handler-id={handlerId}
    >
      <FieldHeader>
        <DragHandle>⋮⋮</DragHandle>
        <FieldLabel>{field.label}</FieldLabel>
        <FieldActions>
          {field.layout?.rowId && (
            <ActionButton onClick={handleUngroupClick} title="グループ解除">
              ↔️
            </ActionButton>
          )}
          <ActionButton onClick={handleDeleteClick} title="削除">
            🗑️
          </ActionButton>
        </FieldActions>
      </FieldHeader>
      
      <FieldPreview>
        <FieldRenderer field={field} isPreview={true} />
      </FieldPreview>
      
      {field.required && <RequiredBadge>必須</RequiredBadge>}
    </FieldContainer>
  );
};

const FieldContainer = styled.div<{ $isDragging: boolean; $isSelected: boolean }>`
  background: white;
  border: 2px solid ${props => props.$isSelected ? '#667eea' : '#e9ecef'};
  border-radius: 8px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  opacity: ${props => props.$isDragging ? 0.5 : 1};
  position: relative;

  &:hover {
    border-color: #667eea;
    box-shadow: 0 2px 8px rgba(102, 126, 234, 0.1);
  }
`;

const FieldHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
`;

const DragHandle = styled.div`
  color: #666;
  cursor: grab;
  font-size: 12px;
  padding: 4px;
  
  &:active {
    cursor: grabbing;
  }
`;

const FieldLabel = styled.div`
  flex: 1;
  font-weight: 600;
  color: #333;
  font-size: 14px;
`;

const FieldActions = styled.div`
  display: flex;
  gap: 4px;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  font-size: 14px;
  transition: background-color 0.2s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.1);
  }
`;

const FieldPreview = styled.div`
  pointer-events: none;
`;

const RequiredBadge = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  background: #ff6b6b;
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
`;
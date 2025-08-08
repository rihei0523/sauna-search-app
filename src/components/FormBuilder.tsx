import React, { useEffect, useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import styled from 'styled-components';
import { useFormBuilderStore } from '../stores/formBuilderStore';
import { FieldPalette } from './formBuilder/FieldPalette';
import { FormCanvas } from './formBuilder/FormCanvas';
import { FieldPropertiesPanel } from './formBuilder/FieldPropertiesPanel';
import { FormListModal } from './formBuilder/FormListModal';
import { generateDatabaseSchema, generateSQLCreateTable } from '../utils/schemaGenerator';

export const FormBuilder: React.FC = () => {
  const { currentForm, createNewForm, saveCurrentForm, loadSavedForms } = useFormBuilderStore();
  const [showFormList, setShowFormList] = useState(false);
  const [showSchema, setShowSchema] = useState(false);

  useEffect(() => {
    if (!currentForm) {
      createNewForm('新しいフォーム', 'フォームビルダーで作成されたフォーム');
    }
    loadSavedForms();
  }, [currentForm, createNewForm, loadSavedForms]);

  const handleSave = () => {
    saveCurrentForm();
    alert('フォームが保存されました！');
  };

  const handleShowSchema = () => {
    if (currentForm) {
      setShowSchema(true);
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <BuilderContainer>
        <BuilderHeader>
          <HeaderContent>
            <Title>🏗️ フォームビルダー</Title>
            <Subtitle>ドラッグ&ドロップでフォームを作成</Subtitle>
          </HeaderContent>
          <HeaderActions>
            <ActionButton onClick={() => setShowFormList(true)}>
              📁 フォーム一覧
            </ActionButton>
            <ActionButton onClick={handleSave}>
              💾 保存
            </ActionButton>
            <ActionButton onClick={handleShowSchema}>
              🗄️ スキーマ
            </ActionButton>
          </HeaderActions>
        </BuilderHeader>

        <BuilderLayout>
          <Sidebar>
            <FieldPalette />
          </Sidebar>

          <MainArea>
            <FormCanvas />
          </MainArea>

          <PropertiesArea>
            <FieldPropertiesPanel />
          </PropertiesArea>
        </BuilderLayout>

        {showFormList && (
          <FormListModal onClose={() => setShowFormList(false)} />
        )}

        {showSchema && currentForm && (
          <SchemaModal onClick={() => setShowSchema(false)}>
            <SchemaContent onClick={e => e.stopPropagation()}>
              <SchemaHeader>
                <h3>📊 データベーススキーマ</h3>
                <CloseButton onClick={() => setShowSchema(false)}>✕</CloseButton>
              </SchemaHeader>
              <SchemaCode>
                {generateSQLCreateTable(generateDatabaseSchema(currentForm))}
              </SchemaCode>
            </SchemaContent>
          </SchemaModal>
        )}
      </BuilderContainer>
    </DndProvider>
  );
};

const BuilderContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
`;

const BuilderHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
`;

const HeaderContent = styled.div``;

const Title = styled.h1`
  color: white;
  font-size: 32px;
  margin: 0 0 4px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 16px;
  margin: 0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 12px;
`;

const ActionButton = styled.button`
  background: white;
  border: none;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  color: #667eea;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const BuilderLayout = styled.div`
  display: grid;
  grid-template-columns: 280px 1fr 320px;
  gap: 24px;
  max-width: 1600px;
  margin: 0 auto;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
  }
`;

const Sidebar = styled.aside``;

const MainArea = styled.main``;

const PropertiesArea = styled.aside``;

const SchemaModal = styled.div`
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

const SchemaContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  max-height: 80vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const SchemaHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  
  h3 {
    margin: 0;
    color: #333;
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  
  &:hover {
    background: rgba(0, 0, 0, 0.1);
  }
`;

const SchemaCode = styled.pre`
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 16px;
  overflow: auto;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 12px;
  line-height: 1.4;
  color: #333;
  white-space: pre-wrap;
`;
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FormDefinition, FormSubmission } from '../types/formBuilder';
import { FormStorageService } from '../services/formStorage';

export const DataManager: React.FC = () => {
  const [forms, setForms] = useState<FormDefinition[]>([]);
  const [selectedForm, setSelectedForm] = useState<FormDefinition | null>(null);
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  useEffect(() => {
    loadForms();
  }, []);

  useEffect(() => {
    if (selectedForm) {
      loadSubmissions(selectedForm.id);
    }
  }, [selectedForm]);

  const loadForms = () => {
    const allForms = FormStorageService.getAllForms();
    setForms(allForms);
    if (allForms.length > 0 && !selectedForm) {
      setSelectedForm(allForms[0]);
    }
  };

  const loadSubmissions = (formId: string) => {
    const formSubmissions = FormStorageService.getFormSubmissions(formId);
    setSubmissions(formSubmissions);
  };

  const handleExportCSV = () => {
    if (!selectedForm) return;
    
    const csvData = FormStorageService.exportToCSV(selectedForm.id);
    if (csvData) {
      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `${selectedForm.name}_data.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert('エクスポートするデータがありません');
    }
  };

  const handleDeleteSubmission = (submissionId: string) => {
    if (confirm('この投稿を削除しますか？')) {
      FormStorageService.deleteSubmission(submissionId);
      if (selectedForm) {
        loadSubmissions(selectedForm.id);
      }
    }
  };

  const formatValue = (value: any): string => {
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    if (typeof value === 'object' && value !== null) {
      return JSON.stringify(value);
    }
    return String(value || '');
  };

  return (
    <ManagerContainer>
      <Header>
        <HeaderContent>
          <Title>📊 データ管理</Title>
          <Subtitle>フォームの投稿データを確認・管理</Subtitle>
        </HeaderContent>
        
        {selectedForm && (
          <HeaderActions>
            <ViewModeButton 
              $active={viewMode === 'table'}
              onClick={() => setViewMode('table')}
            >
              📋 テーブル表示
            </ViewModeButton>
            <ViewModeButton 
              $active={viewMode === 'cards'}
              onClick={() => setViewMode('cards')}
            >
              🎴 カード表示
            </ViewModeButton>
            <ExportButton onClick={handleExportCSV}>
              📊 CSV出力
            </ExportButton>
          </HeaderActions>
        )}
      </Header>

      <ContentLayout>
        <Sidebar>
          <SidebarTitle>フォーム一覧</SidebarTitle>
          <FormList>
            {forms.map((form) => {
              const submissionCount = FormStorageService.getFormSubmissions(form.id).length;
              return (
                <FormItem 
                  key={form.id}
                  $selected={selectedForm?.id === form.id}
                  onClick={() => setSelectedForm(form)}
                >
                  <FormName>{form.name}</FormName>
                  <FormStats>
                    {form.fields.length}フィールド • {submissionCount}件
                  </FormStats>
                </FormItem>
              );
            })}
          </FormList>
        </Sidebar>

        <MainContent>
          {selectedForm ? (
            <>
              <ContentHeader>
                <FormInfo>
                  <SelectedFormName>{selectedForm.name}</SelectedFormName>
                  <FormMeta>
                    {submissions.length}件の投稿データ
                  </FormMeta>
                </FormInfo>
              </ContentHeader>

              {submissions.length === 0 ? (
                <EmptyState>
                  <EmptyIcon>📝</EmptyIcon>
                  <EmptyText>まだ投稿データがありません</EmptyText>
                </EmptyState>
              ) : viewMode === 'table' ? (
                <TableContainer>
                  <Table>
                    <thead>
                      <tr>
                        <Th>投稿日時</Th>
                        {selectedForm.fields.map((field) => (
                          <Th key={field.id}>{field.label}</Th>
                        ))}
                        <Th>操作</Th>
                      </tr>
                    </thead>
                    <tbody>
                      {submissions.map((submission) => (
                        <tr key={submission.id}>
                          <Td>
                            {new Date(submission.submitted_at).toLocaleString('ja-JP')}
                          </Td>
                          {selectedForm.fields.map((field) => (
                            <Td key={field.id}>
                              {formatValue(submission.data[field.id])}
                            </Td>
                          ))}
                          <Td>
                            <DeleteButton 
                              onClick={() => handleDeleteSubmission(submission.id)}
                            >
                              🗑️
                            </DeleteButton>
                          </Td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </TableContainer>
              ) : (
                <CardsContainer>
                  {submissions.map((submission) => (
                    <SubmissionCard key={submission.id}>
                      <CardHeader>
                        <CardDate>
                          {new Date(submission.submitted_at).toLocaleString('ja-JP')}
                        </CardDate>
                        <DeleteButton 
                          onClick={() => handleDeleteSubmission(submission.id)}
                        >
                          🗑️
                        </DeleteButton>
                      </CardHeader>
                      
                      <CardContent>
                        {selectedForm.fields.map((field) => (
                          <FieldRow key={field.id}>
                            <FieldLabel>{field.label}:</FieldLabel>
                            <FieldValue>
                              {formatValue(submission.data[field.id])}
                            </FieldValue>
                          </FieldRow>
                        ))}
                      </CardContent>
                    </SubmissionCard>
                  ))}
                </CardsContainer>
              )}
            </>
          ) : (
            <EmptyState>
              <EmptyIcon>📂</EmptyIcon>
              <EmptyText>フォームを選択してください</EmptyText>
            </EmptyState>
          )}
        </MainContent>
      </ContentLayout>
    </ManagerContainer>
  );
};

const ManagerContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
`;

const Header = styled.header`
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

const ViewModeButton = styled.button<{ $active: boolean }>`
  background: ${props => props.$active ? 'white' : 'rgba(255, 255, 255, 0.2)'};
  color: ${props => props.$active ? '#667eea' : 'white'};
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.$active ? 'white' : 'rgba(255, 255, 255, 0.3)'};
  }
`;

const ExportButton = styled.button`
  background: #28a745;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #218838;
  }
`;

const ContentLayout = styled.div`
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const Sidebar = styled.aside`
  background: white;
  border-radius: 12px;
  padding: 20px;
  height: fit-content;
`;

const SidebarTitle = styled.h3`
  margin: 0 0 16px 0;
  color: #333;
  font-size: 18px;
`;

const FormList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FormItem = styled.div<{ $selected: boolean }>`
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${props => props.$selected ? '#667eea' : 'transparent'};
  color: ${props => props.$selected ? 'white' : '#333'};
  
  &:hover {
    background: ${props => props.$selected ? '#667eea' : '#f8f9fa'};
  }
`;

const FormName = styled.div`
  font-weight: 600;
  margin-bottom: 4px;
`;

const FormStats = styled.div`
  font-size: 12px;
  opacity: 0.8;
`;

const MainContent = styled.main`
  background: white;
  border-radius: 12px;
  padding: 24px;
  min-height: 500px;
`;

const ContentHeader = styled.div`
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e9ecef;
`;

const FormInfo = styled.div``;

const SelectedFormName = styled.h2`
  margin: 0 0 4px 0;
  color: #333;
  font-size: 24px;
`;

const FormMeta = styled.p`
  margin: 0;
  color: #666;
  font-size: 14px;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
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

const TableContainer = styled.div`
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  background: #f8f9fa;
  padding: 12px;
  text-align: left;
  border-bottom: 2px solid #e9ecef;
  font-weight: 600;
  color: #333;
  white-space: nowrap;
`;

const Td = styled.td`
  padding: 12px;
  border-bottom: 1px solid #e9ecef;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const DeleteButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  font-size: 14px;
  
  &:hover {
    background: rgba(255, 0, 0, 0.1);
  }
`;

const CardsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
`;

const SubmissionCard = styled.div`
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 16px;
  background: #f8f9fa;
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e9ecef;
`;

const CardDate = styled.div`
  font-size: 12px;
  color: #666;
  font-weight: 600;
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FieldRow = styled.div`
  display: flex;
  gap: 8px;
`;

const FieldLabel = styled.div`
  font-weight: 600;
  color: #333;
  min-width: 100px;
  font-size: 14px;
`;

const FieldValue = styled.div`
  color: #666;
  flex: 1;
  font-size: 14px;
  word-break: break-word;
`;
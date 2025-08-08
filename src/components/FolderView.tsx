import React from 'react';
import styled from 'styled-components';
import { AppItem, FolderItem } from '../stores/navigationStore';

interface FolderViewProps {
  folder: FolderItem;
  apps: AppItem[];
  onAppClick: (appId: string) => void;
  isAuthenticated: boolean;
}

export const FolderView: React.FC<FolderViewProps> = ({
  folder,
  apps,
  onAppClick,
  isAuthenticated
}) => {
  if (apps.length === 0) {
    return (
      <EmptyFolder>
        <EmptyIcon>📁</EmptyIcon>
        <EmptyTitle>{folder.name}</EmptyTitle>
        <EmptyMessage>このフォルダにはアプリがありません</EmptyMessage>
      </EmptyFolder>
    );
  }

  return (
    <FolderContainer>
      <FolderHeader>
        <FolderTitle>
          📁 {folder.name}
        </FolderTitle>
        <AppCount>{apps.length}個のアプリ</AppCount>
      </FolderHeader>
      
      <AppsGrid>
        {apps.map(app => (
          <AppCard
            key={app.id}
            onClick={() => onAppClick(app.id)}
            disabled={app.requiresAuth && !isAuthenticated}
          >
            <AppIcon>📱</AppIcon>
            <AppInfo>
              <AppName>{app.name}</AppName>
              <AppDescription>{app.description}</AppDescription>
              {app.requiresAuth && !isAuthenticated && (
                <AuthRequired>🔒 認証が必要です</AuthRequired>
              )}
            </AppInfo>
          </AppCard>
        ))}
      </AppsGrid>
    </FolderContainer>
  );
};

const FolderContainer = styled.div`
  padding: 20px;
`;

const FolderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e2e8f0;
`;

const FolderTitle = styled.h1`
  font-size: 24px;
  font-weight: 600;
  color: #1e40af;
  margin: 0;
`;

const AppCount = styled.div`
  font-size: 14px;
  color: #64748b;
  background: #f1f5f9;
  padding: 4px 12px;
  border-radius: 12px;
`;

const AppsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
`;

const AppCard = styled.div<{ disabled?: boolean }>`
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 20px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.2s;
  opacity: ${props => props.disabled ? 0.6 : 1};
  display: flex;
  align-items: flex-start;
  gap: 16px;

  &:hover {
    ${props => !props.disabled && `
      border-color: #2563eb;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.1);
      transform: translateY(-2px);
    `}
  }
`;

const AppIcon = styled.div`
  font-size: 24px;
  min-width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f1f5f9;
  border-radius: 8px;
`;

const AppInfo = styled.div`
  flex: 1;
`;

const AppName = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1e40af;
  margin: 0 0 8px 0;
`;

const AppDescription = styled.p`
  font-size: 14px;
  color: #64748b;
  margin: 0 0 8px 0;
  line-height: 1.4;
`;

const AuthRequired = styled.div`
  font-size: 12px;
  color: #dc2626;
  font-weight: 500;
`;

const EmptyFolder = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #64748b;
`;

const EmptyIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

const EmptyTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #374151;
  margin: 0 0 8px 0;
`;

const EmptyMessage = styled.p`
  font-size: 14px;
  margin: 0;
`;
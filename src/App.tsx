import React, { useState } from 'react';
import styled from 'styled-components';
import SearchForm from './components/SearchForm';
import SaunaCard from './components/SaunaCard';
import RestaurantCard from './components/RestaurantCard';
import { TodoApp } from './components/TodoApp';
import { TokyoSaunaInfo } from './components/TokyoSaunaInfo';
import { FormBuilder } from './components/FormBuilder';
import { FormViewer } from './components/FormViewer';
import { DataManager } from './components/DataManager';
import { Auth } from './components/Auth';
import { RouteSearch } from './components/RouteSearch';
import { SaunaDetailModal } from './components/RestaurantModal';
import { FolderView } from './components/FolderView';
import { useAuthStore } from './stores/authStore';
import { useNavigationStore, AppType } from './stores/navigationStore';
import { mockSaunas, mockRestaurants } from './services/mockData';
import { Sauna, Restaurant } from './types';

const App: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { 
    apps, 
    folders, 
    createFolder, 
    toggleFolderExpanded, 
    moveAppToFolder,
    deleteApp,
    getAppsInFolder,
    getFolderById
  } = useNavigationStore();
  
  const [activeAppId, setActiveAppId] = useState<string>('sauna');
  const [viewMode, setViewMode] = useState<'app' | 'folder'>('app');
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);
  const [filteredSaunas, setFilteredSaunas] = useState<Sauna[]>(mockSaunas);
  const [selectedSauna, setSelectedSauna] = useState<Sauna | null>(null);
  const [nearbyRestaurants, setNearbyRestaurants] = useState<Restaurant[]>([]);
  const [showTokyoInfo, setShowTokyoInfo] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [showRestaurantModal, setShowRestaurantModal] = useState<boolean>(false);
  const [showCreateFolderModal, setShowCreateFolderModal] = useState<boolean>(false);
  const [newFolderName, setNewFolderName] = useState<string>('');
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState<boolean>(false);
  const [appToDelete, setAppToDelete] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{
    show: boolean;
    x: number;
    y: number;
    type: 'app' | 'folder' | 'empty';
    itemId?: string;
  }>({ show: false, x: 0, y: 0, type: 'empty' });

  const currentApp = apps.find(app => app.id === activeAppId);
  const currentAppType = currentApp?.type || 'sauna';
  const currentFolder = activeFolderId ? getFolderById(activeFolderId) : null;

  const handleSearch = (filters: any) => {
    let filtered = mockSaunas;

    if (filters.location) {
      filtered = filtered.filter(sauna => 
        sauna.name.toLowerCase().includes(filters.location.toLowerCase()) ||
        sauna.address.toLowerCase().includes(filters.location.toLowerCase())
      );
      
      // 東京都の検索時に情報表示を有効化
      setShowTokyoInfo(filters.location.includes('東京') || filters.location.includes('Tokyo'));
    } else {
      setShowTokyoInfo(false);
    }

    if (filters.sauna_temp) {
      filtered = filtered.filter(sauna => 
        sauna.facilities.sauna_rooms.some(room => room.temperature >= filters.sauna_temp)
      );
    }

    if (filters.cold_bath_temp) {
      filtered = filtered.filter(sauna => 
        sauna.facilities.cold_baths.some(bath => bath.temperature <= filters.cold_bath_temp)
      );
    }

    if (filters.max_price) {
      filtered = filtered.filter(sauna => sauna.pricing.adult <= filters.max_price);
    }

    setFilteredSaunas(filtered);
    setSelectedSauna(null);
    setNearbyRestaurants([]);
  };

  const handleSaunaClick = (sauna: Sauna) => {
    setSelectedSauna(sauna);
    
    const restaurants = mockRestaurants.filter(restaurant => {
      const saunaLat = sauna.latitude;
      const saunaLng = sauna.longitude;
      const restLat = restaurant.latitude;
      const restLng = restaurant.longitude;
      
      const distance = Math.sqrt(
        Math.pow(saunaLat - restLat, 2) + Math.pow(saunaLng - restLng, 2)
      ) * 111000;
      
      return distance <= 2000;
    });
    
    setNearbyRestaurants(restaurants);
    setShowRestaurantModal(true);
  };

  const handleRestaurantClick = (restaurant: Restaurant) => {
    alert(`${restaurant.name}の詳細画面（未実装）`);
  };

  // 認証が必要なアプリで未認証の場合
  if (!isAuthenticated && currentApp?.requiresAuth) {
    return <Auth />;
  }

  const handleCreateFolder = () => {
    if (newFolderName.trim()) {
      createFolder(newFolderName.trim());
      setNewFolderName('');
      setShowCreateFolderModal(false);
    }
  };

  const handleContextMenu = (e: React.MouseEvent, type: 'app' | 'folder' | 'empty', itemId?: string) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({
      show: true,
      x: e.clientX,
      y: e.clientY,
      type,
      itemId
    });
  };

  const handleCloseContextMenu = () => {
    setContextMenu(prev => ({ ...prev, show: false }));
  };

  const handleDeleteApp = (appId: string) => {
    setAppToDelete(appId);
    setShowDeleteConfirmModal(true);
    handleCloseContextMenu();
  };

  const confirmDeleteApp = () => {
    if (appToDelete) {
      deleteApp(appToDelete);
      
      // 削除されたアプリがアクティブだった場合、最初に利用可能なアプリに切り替え
      if (activeAppId === appToDelete) {
        const remainingApps = apps.filter(app => app.id !== appToDelete);
        if (remainingApps.length > 0) {
          setActiveAppId(remainingApps[0].id);
        }
      }
      
      setAppToDelete(null);
      setShowDeleteConfirmModal(false);
    }
  };

  const cancelDeleteApp = () => {
    setAppToDelete(null);
    setShowDeleteConfirmModal(false);
  };

  const handleFolderClick = (folderId: string) => {
    setViewMode('folder');
    setActiveFolderId(folderId);
    toggleFolderExpanded(folderId);
  };

  const handleAppSelect = (appId: string) => {
    setViewMode('app');
    setActiveAppId(appId);
    setActiveFolderId(null);
  };

  return (
    <AppContainer>
      <Sidebar isOpen={sidebarOpen}>
        <SidebarHeader>
          <SidebarToggle onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? '←' : '→'}
          </SidebarToggle>
          {sidebarOpen && <SidebarTitle>アプリ一覧</SidebarTitle>}
        </SidebarHeader>
        
        {sidebarOpen && (
          <NavList onContextMenu={(e) => handleContextMenu(e, 'empty')}>
            {/* ルートレベルのアプリ */}
            {getAppsInFolder(undefined).map(app => (
              <AppItem
                key={app.id}
                active={viewMode === 'app' && activeAppId === app.id}
                onClick={() => handleAppSelect(app.id)}
                onContextMenu={(e) => handleContextMenu(e, 'app', app.id)}
              >
                <AppIcon>📱</AppIcon>
                <AppName>{app.name}</AppName>
                {app.requiresAuth && !isAuthenticated && <AuthIcon>🔒</AuthIcon>}
              </AppItem>
            ))}

            {/* フォルダ */}
            {folders.map(folder => (
              <FolderItem key={folder.id}>
                <FolderHeader 
                  active={viewMode === 'folder' && activeFolderId === folder.id}
                  onClick={() => handleFolderClick(folder.id)}
                  onContextMenu={(e) => handleContextMenu(e, 'folder', folder.id)}
                >
                  <FolderIcon expanded={folder.expanded}>
                    {folder.expanded ? '📂' : '📁'}
                  </FolderIcon>
                  <FolderName>{folder.name}</FolderName>
                  <ExpandIcon expanded={folder.expanded}>
                    {folder.expanded ? '▼' : '▶'}
                  </ExpandIcon>
                </FolderHeader>
                {folder.expanded && (
                  <SubNavList>
                    {getAppsInFolder(folder.id).map(app => (
                      <SubAppItem
                        key={app.id}
                        active={viewMode === 'app' && activeAppId === app.id}
                        onClick={() => handleAppSelect(app.id)}
                        onContextMenu={(e) => handleContextMenu(e, 'app', app.id)}
                      >
                        <AppIcon>📱</AppIcon>
                        <AppName>{app.name}</AppName>
                        {app.requiresAuth && !isAuthenticated && <AuthIcon>🔒</AuthIcon>}
                      </SubAppItem>
                    ))}
                  </SubNavList>
                )}
              </FolderItem>
            ))}

            {/* フォルダ作成ボタン */}
            <CreateFolderButton onClick={() => setShowCreateFolderModal(true)}>
              ➕ フォルダを作成
            </CreateFolderButton>
          </NavList>
        )}
        
        {sidebarOpen && (
          <UserInfo>
            {isAuthenticated ? (
              <>
                <UserName>👤 {user?.name}</UserName>
                <LogoutButton onClick={logout}>ログアウト</LogoutButton>
              </>
            ) : (
              <LoginPrompt onClick={() => setActiveAppId('formbuilder')}>
                ログイン
              </LoginPrompt>
            )}
          </UserInfo>
        )}
      </Sidebar>

      <MainWrapper sidebarOpen={sidebarOpen}>
        <Header>
          <Title>
            {viewMode === 'folder' && currentFolder 
              ? `📁 ${currentFolder.name}`
              : currentApp 
              ? `📱 ${currentApp.name}` 
              : 'アプリが見つかりません'
            }
          </Title>
          <Subtitle>
            {viewMode === 'folder' && currentFolder
              ? `${getAppsInFolder(currentFolder.id).length}個のアプリが含まれています`
              : currentApp?.description || ''
            }
          </Subtitle>
        </Header>

        <MainContent>
        {viewMode === 'folder' && currentFolder ? (
          <FolderView
            folder={currentFolder}
            apps={getAppsInFolder(currentFolder.id)}
            onAppClick={handleAppSelect}
            isAuthenticated={isAuthenticated}
          />
        ) : viewMode === 'app' && currentAppType === 'sauna' ? (
          <>
            <SearchForm onSearch={handleSearch} />
            
            <TokyoSaunaInfo isVisible={showTokyoInfo} />
            
            <SaunaSection>
              <SectionTitle>
                サウナ施設 ({filteredSaunas.length}件)
                {showTokyoInfo && <TokyoBadge>🗼 東京都</TokyoBadge>}
              </SectionTitle>
              <SaunaGrid>
                {filteredSaunas.map(sauna => (
                  <SaunaCard
                    key={sauna.id}
                    sauna={sauna}
                    onClick={() => handleSaunaClick(sauna)}
                  />
                ))}
              </SaunaGrid>
            </SaunaSection>
          </>
        ) : viewMode === 'app' && currentAppType === 'routesearch' ? (
          <RouteSearch />
        ) : viewMode === 'app' && currentAppType === 'todo' ? (
          <TodoApp />
        ) : viewMode === 'app' && currentAppType === 'formviewer' ? (
          <FormViewer />
        ) : viewMode === 'app' && currentAppType === 'formbuilder' ? (
          <FormBuilder />
        ) : viewMode === 'app' && currentAppType === 'datamanager' ? (
          <DataManager />
        ) : (
          <div style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>
            <h3>アプリが見つかりません</h3>
            <p>左のサイドバーからアプリを選択してください</p>
          </div>
        )}
        </MainContent>
      </MainWrapper>

      {selectedSauna && (
        <SaunaDetailModal
          isOpen={showRestaurantModal}
          onClose={() => setShowRestaurantModal(false)}
          sauna={selectedSauna}
          restaurants={nearbyRestaurants}
          onRestaurantClick={handleRestaurantClick}
        />
      )}

      {/* フォルダ作成モーダル */}
      {showCreateFolderModal && (
        <ModalOverlay onClick={() => setShowCreateFolderModal(false)}>
          <CreateFolderModal onClick={(e) => e.stopPropagation()}>
            <ModalTitle>新しいフォルダを作成</ModalTitle>
            <ModalInput
              type="text"
              placeholder="フォルダ名を入力"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleCreateFolder()}
              autoFocus
            />
            <ModalButtons>
              <ModalButton onClick={() => setShowCreateFolderModal(false)}>
                キャンセル
              </ModalButton>
              <ModalButton primary onClick={handleCreateFolder}>
                作成
              </ModalButton>
            </ModalButtons>
          </CreateFolderModal>
        </ModalOverlay>
      )}

      {/* アプリ削除確認モーダル */}
      {showDeleteConfirmModal && appToDelete && (
        <ModalOverlay onClick={cancelDeleteApp}>
          <DeleteConfirmModal onClick={(e) => e.stopPropagation()}>
            <ModalTitle>アプリを削除</ModalTitle>
            <DeleteMessage>
              「{apps.find(app => app.id === appToDelete)?.name}」を削除しますか？
              <br />
              この操作は取り消せません。
            </DeleteMessage>
            <ModalButtons>
              <ModalButton onClick={cancelDeleteApp}>
                キャンセル
              </ModalButton>
              <ModalButton danger onClick={confirmDeleteApp}>
                削除
              </ModalButton>
            </ModalButtons>
          </DeleteConfirmModal>
        </ModalOverlay>
      )}

      {/* コンテキストメニュー */}
      {contextMenu.show && (
        <ContextMenuOverlay onClick={handleCloseContextMenu}>
          <ContextMenu
            style={{ left: contextMenu.x, top: contextMenu.y }}
            onClick={(e) => e.stopPropagation()}
          >
            {contextMenu.type === 'app' && (
              <>
                <ContextMenuItem onClick={() => {
                  // アプリをルートに移動
                  if (contextMenu.itemId) {
                    moveAppToFolder(contextMenu.itemId, undefined);
                  }
                  handleCloseContextMenu();
                }}>
                  📤 ルートに移動
                </ContextMenuItem>
                {folders.map(folder => (
                  <ContextMenuItem key={folder.id} onClick={() => {
                    if (contextMenu.itemId) {
                      moveAppToFolder(contextMenu.itemId, folder.id);
                    }
                    handleCloseContextMenu();
                  }}>
                    📁 {folder.name}に移動
                  </ContextMenuItem>
                ))}
                <ContextMenuSeparator />
                <ContextMenuItem 
                  danger
                  onClick={() => {
                    if (contextMenu.itemId) {
                      handleDeleteApp(contextMenu.itemId);
                    }
                  }}
                >
                  🗑️ アプリを削除
                </ContextMenuItem>
              </>
            )}
            {contextMenu.type === 'empty' && (
              <ContextMenuItem onClick={() => {
                setShowCreateFolderModal(true);
                handleCloseContextMenu();
              }}>
                ➕ フォルダを作成
              </ContextMenuItem>
            )}
          </ContextMenu>
        </ContextMenuOverlay>
      )}

      {/* グローバルクリックハンドラー */}
      {contextMenu.show && (
        <div 
          style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            zIndex: 999 
          }} 
          onClick={handleCloseContextMenu}
        />
      )}
    </AppContainer>
  );
};

const AppContainer = styled.div`
  min-height: 100vh;
  background: #ffffff;
  display: flex;
`;

const Sidebar = styled.aside<{ isOpen: boolean }>`
  width: ${props => props.isOpen ? '240px' : '50px'};
  min-height: 100vh;
  background: #f8fafc;
  border-right: 1px solid #e2e8f0;
  transition: width 0.3s ease;
  display: flex;
  flex-direction: column;
`;

const SidebarHeader = styled.div`
  padding: 20px 16px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const SidebarTitle = styled.h2`
  font-size: 16px;
  font-weight: 600;
  color: #1e40af;
  margin: 0;
`;

const SidebarToggle = styled.button`
  background: none;
  border: none;
  font-size: 16px;
  color: #64748b;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: background-color 0.2s;

  &:hover {
    background: #e2e8f0;
  }
`;

const NavList = styled.nav`
  flex: 1;
  padding: 16px 0;
`;

const NavItem = styled.div<{ active: boolean }>`
  padding: 12px 20px;
  cursor: pointer;
  color: ${props => props.active ? '#2563eb' : '#64748b'};
  font-weight: ${props => props.active ? '600' : '400'};
  font-size: 14px;
  transition: all 0.2s;
  border-left: 3px solid ${props => props.active ? '#2563eb' : 'transparent'};
  background: ${props => props.active ? '#dbeafe' : 'transparent'};

  &:hover {
    background: ${props => props.active ? '#dbeafe' : '#f1f5f9'};
    color: #2563eb;
  }
`;

const FolderItem = styled.div`
  display: flex;
  flex-direction: column;
`;

const FolderHeader = styled.div<{ active: boolean }>`
  padding: 12px 20px;
  cursor: pointer;
  color: ${props => props.active ? '#2563eb' : '#64748b'};
  font-weight: ${props => props.active ? '600' : '400'};
  font-size: 14px;
  transition: all 0.2s;
  border-left: 3px solid ${props => props.active ? '#2563eb' : 'transparent'};
  background: ${props => props.active ? '#dbeafe' : 'transparent'};
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background: ${props => props.active ? '#dbeafe' : '#f1f5f9'};
    color: #2563eb;
  }
`;

const FolderIcon = styled.span<{ expanded: boolean }>`
  font-size: 16px;
`;

const ExpandIcon = styled.span<{ expanded: boolean }>`
  margin-left: auto;
  font-size: 10px;
  color: #94a3b8;
`;

const SubNavList = styled.div`
  background: #f8fafc;
  border-left: 3px solid #e2e8f0;
`;

const SubNavItem = styled.div<{ active: boolean }>`
  padding: 8px 20px 8px 40px;
  cursor: pointer;
  color: ${props => props.active ? '#2563eb' : '#64748b'};
  font-weight: ${props => props.active ? '600' : '400'};
  font-size: 13px;
  transition: all 0.2s;
  background: ${props => props.active ? '#dbeafe' : 'transparent'};

  &:hover {
    background: ${props => props.active ? '#dbeafe' : '#e2e8f0'};
    color: #2563eb;
  }
`;

const AppItem = styled.div<{ active: boolean }>`
  padding: 12px 20px;
  cursor: pointer;
  color: ${props => props.active ? '#2563eb' : '#64748b'};
  font-weight: ${props => props.active ? '600' : '400'};
  font-size: 14px;
  transition: all 0.2s;
  border-left: 3px solid ${props => props.active ? '#2563eb' : 'transparent'};
  background: ${props => props.active ? '#dbeafe' : 'transparent'};
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background: ${props => props.active ? '#dbeafe' : '#f1f5f9'};
    color: #2563eb;
  }
`;

const SubAppItem = styled.div<{ active: boolean }>`
  padding: 8px 20px 8px 40px;
  cursor: pointer;
  color: ${props => props.active ? '#2563eb' : '#64748b'};
  font-weight: ${props => props.active ? '600' : '400'};
  font-size: 13px;
  transition: all 0.2s;
  background: ${props => props.active ? '#dbeafe' : 'transparent'};
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background: ${props => props.active ? '#dbeafe' : '#e2e8f0'};
    color: #2563eb;
  }
`;

const AppIcon = styled.span`
  font-size: 16px;
  min-width: 20px;
`;

const AppName = styled.span`
  flex: 1;
`;

const AuthIcon = styled.span`
  font-size: 12px;
  color: #94a3b8;
`;

const FolderName = styled.span`
  flex: 1;
`;

const CreateFolderButton = styled.button`
  margin: 8px 20px;
  padding: 8px 12px;
  background: #f1f5f9;
  border: 1px dashed #cbd5e1;
  border-radius: 6px;
  color: #64748b;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #e2e8f0;
    border-color: #2563eb;
    color: #2563eb;
  }
`;

// モーダル関連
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
  z-index: 1001;
`;

const CreateFolderModal = styled.div`
  background: white;
  border-radius: 8px;
  padding: 24px;
  width: 320px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
`;

const ModalTitle = styled.h3`
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #1e40af;
`;

const ModalInput = styled.input`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;

  &:focus {
    outline: none;
    border-color: #2563eb;
  }
`;

const ModalButtons = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`;

const ModalButton = styled.button<{ primary?: boolean; danger?: boolean }>`
  padding: 6px 12px;
  border: 1px solid ${props => 
    props.danger ? '#dc2626' :
    props.primary ? '#2563eb' : '#cbd5e1'
  };
  border-radius: 4px;
  background: ${props => 
    props.danger ? '#dc2626' :
    props.primary ? '#2563eb' : 'white'
  };
  color: ${props => 
    props.danger || props.primary ? 'white' : '#64748b'
  };
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${props => 
      props.danger ? '#b91c1c' :
      props.primary ? '#1d4ed8' : '#f1f5f9'
    };
  }
`;

// コンテキストメニュー
const ContextMenuOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
`;

const ContextMenu = styled.div`
  position: fixed;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  min-width: 150px;
  z-index: 1002;
`;

const ContextMenuItem = styled.div<{ danger?: boolean }>`
  padding: 8px 12px;
  font-size: 13px;
  color: ${props => props.danger ? '#dc2626' : '#374151'};
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background: ${props => props.danger ? '#fef2f2' : '#f1f5f9'};
  }

  &:first-child {
    border-top-left-radius: 6px;
    border-top-right-radius: 6px;
  }

  &:last-child {
    border-bottom-left-radius: 6px;
    border-bottom-right-radius: 6px;
  }
`;

const ContextMenuSeparator = styled.div`
  height: 1px;
  background: #e2e8f0;
  margin: 4px 0;
`;

const DeleteConfirmModal = styled.div`
  background: white;
  border-radius: 8px;
  padding: 24px;
  width: 360px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
`;

const DeleteMessage = styled.p`
  margin: 0 0 20px 0;
  font-size: 14px;
  color: #374151;
  line-height: 1.5;
`;

const MainWrapper = styled.div<{ sidebarOpen: boolean }>`
  flex: 1;
  padding: 20px;
  overflow-x: hidden;
`;

const Header = styled.header`
  margin-bottom: 32px;
  background: #2563eb;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
`;

const Title = styled.h1`
  color: white;
  font-size: 28px;
  margin: 0 0 8px 0;
  font-weight: 600;
`;

const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  margin: 0;
  font-weight: 400;
`;

const MainContent = styled.main`
  max-width: 1200px;
  margin: 0 auto;
`;

const SaunaSection = styled.section`
  margin-bottom: 40px;
`;


const SectionTitle = styled.h2`
  color: #1e40af;
  font-size: 20px;
  margin: 0 0 20px 0;
  font-weight: 600;
`;

const SaunaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
`;



const TokyoBadge = styled.span`
  background: #3b82f6;
  color: white;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
  margin-left: 16px;
`;

const UserInfo = styled.div`
  padding: 16px 20px;
  border-top: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const UserName = styled.div`
  color: #374151;
  font-size: 12px;
  font-weight: 500;
`;

const LogoutButton = styled.button`
  background: #f8fafc;
  color: #64748b;
  border: 1px solid #e2e8f0;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #f1f5f9;
    color: #2563eb;
  }
`;

const LoginPrompt = styled.button`
  background: #2563eb;
  color: white;
  border: none;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #1d4ed8;
  }
`;

export default App;
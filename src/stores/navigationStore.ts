import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AppType = 'sauna' | 'todo' | 'formbuilder' | 'formviewer' | 'datamanager' | 'routesearch';

export interface AppItem {
  id: string;
  name: string;
  type: AppType;
  icon: string;
  description: string;
  requiresAuth?: boolean;
  folderId?: string; // 所属フォルダのID
}

export interface FolderItem {
  id: string;
  name: string;
  icon: string;
  expanded: boolean;
  createdAt: string;
}

interface NavigationState {
  apps: AppItem[];
  folders: FolderItem[];
  
  // フォルダ操作
  createFolder: (name: string) => void;
  deleteFolder: (folderId: string) => void;
  renameFolder: (folderId: string, newName: string) => void;
  toggleFolderExpanded: (folderId: string) => void;
  
  // アプリ操作
  moveAppToFolder: (appId: string, folderId?: string) => void;
  deleteApp: (appId: string) => void;
  
  // 取得用ヘルパー
  getAppsInFolder: (folderId?: string) => AppItem[];
  getFolderById: (folderId: string) => FolderItem | undefined;
}

// デフォルトのアプリ一覧
const defaultApps: AppItem[] = [
  {
    id: 'sauna',
    name: 'サウナ検索',
    type: 'sauna',
    icon: '📱',
    description: '水風呂の温度やサウナ室の温度で検索して、近くの美味しいお店も見つけよう'
  },
  {
    id: 'routesearch',
    name: 'ルート検索',
    type: 'routesearch',
    icon: '📱',
    description: '公共交通機関を使った最適ルートと車両位置を案内します'
  },
  {
    id: 'todo',
    name: 'TODO',
    type: 'todo',
    icon: '📱',
    description: 'タスクを管理して効率的に作業を進めよう'
  },
  {
    id: 'formviewer',
    name: 'フォーム回答',
    type: 'formviewer',
    icon: '📱',
    description: '作成されたフォームに回答できます',
    folderId: 'kintone' // デフォルトでKintoneフォルダに配置
  },
  {
    id: 'formbuilder',
    name: 'フォームビルダー',
    type: 'formbuilder',
    icon: '📱',
    description: 'ドラッグ&ドロップでフォームを作成しよう',
    folderId: 'kintone'
  },
  {
    id: 'datamanager',
    name: 'データ管理',
    type: 'datamanager',
    icon: '📱',
    description: 'フォームの投稿データを管理',
    requiresAuth: true,
    folderId: 'kintone'
  }
];

// デフォルトのフォルダ一覧
const defaultFolders: FolderItem[] = [
  {
    id: 'kintone',
    name: 'ジェネリックKintone',
    icon: '📁',
    expanded: false,
    createdAt: new Date().toISOString()
  }
];

export const useNavigationStore = create<NavigationState>()(
  persist(
    (set, get) => ({
      apps: defaultApps,
      folders: defaultFolders,

      createFolder: (name: string) => {
        const newFolder: FolderItem = {
          id: `folder_${Date.now()}`,
          name,
          icon: '📁',
          expanded: false,
          createdAt: new Date().toISOString()
        };
        
        set(state => ({
          folders: [...state.folders, newFolder]
        }));
      },

      deleteFolder: (folderId: string) => {
        set(state => ({
          folders: state.folders.filter(folder => folder.id !== folderId),
          apps: state.apps.map(app => 
            app.folderId === folderId 
              ? { ...app, folderId: undefined }
              : app
          )
        }));
      },

      renameFolder: (folderId: string, newName: string) => {
        set(state => ({
          folders: state.folders.map(folder =>
            folder.id === folderId
              ? { ...folder, name: newName }
              : folder
          )
        }));
      },

      toggleFolderExpanded: (folderId: string) => {
        set(state => ({
          folders: state.folders.map(folder =>
            folder.id === folderId
              ? { ...folder, expanded: !folder.expanded }
              : folder
          )
        }));
      },

      moveAppToFolder: (appId: string, folderId?: string) => {
        set(state => ({
          apps: state.apps.map(app =>
            app.id === appId
              ? { ...app, folderId }
              : app
          )
        }));
      },

      deleteApp: (appId: string) => {
        set(state => ({
          apps: state.apps.filter(app => app.id !== appId)
        }));
      },

      getAppsInFolder: (folderId?: string) => {
        return get().apps.filter(app => app.folderId === folderId);
      },

      getFolderById: (folderId: string) => {
        return get().folders.find(folder => folder.id === folderId);
      }
    }),
    {
      name: 'navigation-storage',
      version: 1 // バージョンを追加してキャッシュをクリア
    }
  )
);
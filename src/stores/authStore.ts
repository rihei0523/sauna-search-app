import { create } from 'zustand';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  
  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<boolean>;
}

// デモ用のユーザーデータ
const DEMO_USERS: User[] = [
  {
    id: 'admin',
    name: '管理者',
    email: 'admin@example.com',
    role: 'admin'
  },
  {
    id: 'user1',
    name: 'ユーザー1',
    email: 'user1@example.com', 
    role: 'user'
  }
];

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,

  login: async (email: string, password: string) => {
    // デモ用の簡単な認証（実際のアプリでは適切な認証を実装）
    const user = DEMO_USERS.find(u => u.email === email);
    
    if (user && password === 'password') {
      set({ user, isAuthenticated: true });
      localStorage.setItem('auth_user', JSON.stringify(user));
      return true;
    }
    
    return false;
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
    localStorage.removeItem('auth_user');
  },

  register: async (name: string, email: string, password: string) => {
    // デモ用の簡単な登録（実際のアプリでは適切な登録処理を実装）
    const existingUser = DEMO_USERS.find(u => u.email === email);
    
    if (existingUser) {
      return false; // 既に存在するユーザー
    }
    
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      email,
      role: 'user'
    };
    
    DEMO_USERS.push(newUser);
    set({ user: newUser, isAuthenticated: true });
    localStorage.setItem('auth_user', JSON.stringify(newUser));
    
    return true;
  },
}));

// アプリ起動時に保存された認証情報を復元
const savedUser = localStorage.getItem('auth_user');
if (savedUser) {
  try {
    const user = JSON.parse(savedUser);
    useAuthStore.setState({ user, isAuthenticated: true });
  } catch (error) {
    localStorage.removeItem('auth_user');
  }
}
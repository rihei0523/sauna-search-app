import React, { useState } from 'react';
import styled from 'styled-components';
import { useAuthStore } from '../stores/authStore';

export const Auth: React.FC = () => {
  const { login, register } = useAuthStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      let success = false;
      
      if (mode === 'login') {
        success = await login(formData.email, formData.password);
        if (!success) {
          setError('メールアドレスまたはパスワードが間違っています');
        }
      } else {
        success = await register(formData.name, formData.email, formData.password);
        if (!success) {
          setError('このメールアドレスは既に登録されています');
        }
      }
    } catch (error) {
      setError('エラーが発生しました。もう一度お試しください。');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <AuthContainer>
      <AuthCard>
        <Header>
          <Title>🏗️ ノーコードツール</Title>
          <Subtitle>
            {mode === 'login' ? 'ログイン' : 'アカウント作成'}
          </Subtitle>
        </Header>

        <DemoInfo>
          <h4>デモ用アカウント</h4>
          <p>メール: admin@example.com</p>
          <p>パスワード: password</p>
        </DemoInfo>

        <Form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <FormGroup>
              <Label>名前</Label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="お名前を入力"
              />
            </FormGroup>
          )}

          <FormGroup>
            <Label>メールアドレス</Label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="email@example.com"
            />
          </FormGroup>

          <FormGroup>
            <Label>パスワード</Label>
            <Input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              placeholder="パスワードを入力"
            />
          </FormGroup>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <SubmitButton type="submit" disabled={isLoading}>
            {isLoading ? '処理中...' : mode === 'login' ? 'ログイン' : 'アカウント作成'}
          </SubmitButton>
        </Form>

        <ToggleMode>
          {mode === 'login' ? (
            <span>
              アカウントをお持ちでない方は{' '}
              <ToggleLink onClick={() => setMode('register')}>
                こちら
              </ToggleLink>
            </span>
          ) : (
            <span>
              既にアカウントをお持ちの方は{' '}
              <ToggleLink onClick={() => setMode('login')}>
                こちら
              </ToggleLink>
            </span>
          )}
        </ToggleMode>
      </AuthCard>
    </AuthContainer>
  );
};

const AuthContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const AuthCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 24px;
`;

const Title = styled.h1`
  color: #333;
  font-size: 28px;
  margin: 0 0 8px 0;
`;

const Subtitle = styled.h2`
  color: #666;
  font-size: 18px;
  margin: 0;
  font-weight: 400;
`;

const DemoInfo = styled.div`
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 24px;
  
  h4 {
    margin: 0 0 8px 0;
    color: #333;
    font-size: 14px;
  }
  
  p {
    margin: 2px 0;
    font-size: 12px;
    color: #666;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-weight: 600;
  color: #333;
  font-size: 14px;
`;

const Input = styled.input`
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const ErrorMessage = styled.div`
  color: #e74c3c;
  font-size: 14px;
  text-align: center;
  background: #fdf2f2;
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #f5c6cb;
`;

const SubmitButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover:not(:disabled) {
    background: #5a6fd8;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ToggleMode = styled.div`
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #666;
`;

const ToggleLink = styled.span`
  color: #667eea;
  cursor: pointer;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;
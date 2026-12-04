import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

const showDevLogin =
  import.meta.env.DEV === true || import.meta.env.VITE_DEV_SKIP_AUTH === 'true';

export const AdminLogin = ({ onLogin, onDevLogin, authError }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="flex items-center justify-center" style={{ minHeight: '100vh', padding: '1rem' }}>
      <Card glass className="text-center animate-fade-in w-full" style={{ maxWidth: 400 }}>
        <div className="stat-icon" style={{ background: 'var(--primary-50)', width: 48, height: 48, margin: '0 auto 1.5rem' }}>
          <Lock size={24} style={{ color: 'var(--primary-color)' }} />
        </div>
        <h2 className="text-2xl font-bold mb-2">Вход для администратора</h2>
        <p className="text-muted mb-6">Введите данные для входа в панель управления.</p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input 
            type="email" 
            placeholder="Email" 
            className="form-input" 
            value={email} onChange={e => setEmail(e.target.value)} required 
          />
          <input 
            type="password" 
            placeholder="Пароль" 
            className="form-input" 
            value={password} onChange={e => setPassword(e.target.value)} required 
          />
          {authError && (
            <p className="text-sm" style={{ color: 'var(--error-500)' }}>
              {typeof authError === 'string' ? authError : 'Ошибка входа'}
            </p>
          )}
          <Button type="submit" className="w-full">Войти</Button>
          {showDevLogin && onDevLogin && (
            <Button
              type="button"
              className="w-full"
              onClick={onDevLogin}
              style={{ background: 'var(--success-50)', color: 'var(--success-700)' }}
            >
              Войти без пароля (dev)
            </Button>
          )}
        </form>
      </Card>
    </div>
  );
};

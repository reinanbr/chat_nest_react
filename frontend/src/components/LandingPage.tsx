import React, { useState } from 'react';
import './LandingPage.css';

interface LandingPageProps {
  onNicknameSet: (nickname: string) => void;
}

/**
 * Componente da página inicial onde o usuário define seu nickname
 */
const LandingPage: React.FC<LandingPageProps> = ({ onNicknameSet }) => {
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Valida e confirma o nickname
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedNickname = nickname.trim();
    
    // Validações
    if (!trimmedNickname) {
      setError('Por favor, digite um nome de usuário');
      return;
    }
    
    if (trimmedNickname.length < 2) {
      setError('Nome deve ter pelo menos 2 caracteres');
      return;
    }
    
    if (trimmedNickname.length > 20) {
      setError('Nome deve ter no máximo 20 caracteres');
      return;
    }
    
    if (!/^[a-zA-Z0-9_-]+$/.test(trimmedNickname)) {
      setError('Nome pode conter apenas letras, números, _ e -');
      return;
    }

    setError('');
    setIsLoading(true);

    // Simula validação
    setTimeout(() => {
      setIsLoading(false);
      onNicknameSet(trimmedNickname);
    }, 500);
  };

  /**
   * Limpa erro quando usuário digita
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNickname(e.target.value);
    if (error) setError('');
  };

  return (
    <div className="landing-page">
      <div className="landing-container">
        <div className="landing-header">
          <h1>💬 Chat Multiplayer</h1>
          <p>Conecte-se e converse em tempo real!</p>
        </div>

        <form onSubmit={handleSubmit} className="nickname-form">
          <div className="form-group">
            <label htmlFor="nickname">Digite seu nome de usuário:</label>
            <input
              id="nickname"
              type="text"
              value={nickname}
              onChange={handleInputChange}
              placeholder="Ex: João123"
              className={error ? 'error' : ''}
              disabled={isLoading}
              autoFocus
              maxLength={20}
            />
            {error && <span className="error-message">{error}</span>}
          </div>

          <button 
            type="submit" 
            disabled={isLoading || !nickname.trim()}
            className="btn-primary"
          >
            {isLoading ? '⏳ Validando...' : '🚀 Entrar no Chat'}
          </button>
        </form>

        <div className="landing-info">
          <h3>🎯 Funcionalidades</h3>
          <ul>
            <li>✅ Criar salas de chat personalizadas</li>
            <li>✅ Entrar em salas existentes</li>
            <li>✅ Chat em tempo real</li>
            <li>✅ Ver quem está digitando</li>
            <li>✅ Lista de usuários online</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

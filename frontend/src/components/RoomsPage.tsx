import React, { useState, useEffect } from 'react';
import type { Room } from '../types/chat.types';
import './RoomsPage.css';

interface RoomsPageProps {
  nickname: string;
  rooms: Room[];
  onCreateRoom: (roomName: string) => void;
  onJoinRoom: (roomId: string) => void;
  onRefresh: () => void;
  isLoading: boolean;
}

/**
 * Componente da página de salas - permite criar ou entrar em salas
 */
const RoomsPage: React.FC<RoomsPageProps> = ({
  nickname,
  rooms,
  onCreateRoom,
  onJoinRoom,
  onRefresh,
  isLoading
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);

  /**
   * Atualiza lista de salas automaticamente
   */
  useEffect(() => {
    const interval = setInterval(onRefresh, 5000); // Atualiza a cada 5 segundos
    return () => clearInterval(interval);
  }, [onRefresh]);

  /**
   * Cria uma nova sala
   */
  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedName = newRoomName.trim();
    
    if (!trimmedName) {
      setError('Digite um nome para a sala');
      return;
    }
    
    if (trimmedName.length < 3) {
      setError('Nome deve ter pelo menos 3 caracteres');
      return;
    }
    
    if (trimmedName.length > 30) {
      setError('Nome deve ter no máximo 30 caracteres');
      return;
    }

    setError('');
    setCreating(true);

    try {
      await onCreateRoom(trimmedName);
      setNewRoomName('');
      setShowCreateForm(false);
    } catch {
      setError('Erro ao criar sala');
    } finally {
      setCreating(false);
    }
  };

  /**
   * Cancela criação de sala
   */
  const handleCancelCreate = () => {
    setShowCreateForm(false);
    setNewRoomName('');
    setError('');
  };

  /**
   * Formata data para exibição
   */
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'Data inválida';
    }
  };

  return (
    <div className="rooms-page">
      <div className="rooms-container">
        {/* Header */}
        <div className="rooms-header">
          <div className="user-info">
            <h1>👋 Olá, {nickname}!</h1>
            <p>Escolha uma sala para conversar</p>
          </div>
          <button 
            onClick={onRefresh} 
            className="btn-refresh"
            disabled={isLoading}
          >
            {isLoading ? '⏳' : '🔄'}
          </button>
        </div>

        {/* Ações */}
        <div className="rooms-actions">
          {!showCreateForm ? (
            <button 
              onClick={() => setShowCreateForm(true)}
              className="btn-create"
            >
              ➕ Criar Nova Sala
            </button>
          ) : (
            <form onSubmit={handleCreateRoom} className="create-room-form">
              <div className="form-row">
                <input
                  type="text"
                  value={newRoomName}
                  onChange={(e) => setNewRoomName(e.target.value)}
                  placeholder="Nome da sala..."
                  className={error ? 'error' : ''}
                  disabled={creating}
                  autoFocus
                  maxLength={30}
                />
                <button 
                  type="submit" 
                  disabled={creating || !newRoomName.trim()}
                  className="btn-confirm"
                >
                  {creating ? '⏳' : '✅'}
                </button>
                <button 
                  type="button"
                  onClick={handleCancelCreate}
                  disabled={creating}
                  className="btn-cancel"
                >
                  ❌
                </button>
              </div>
              {error && <span className="error-message">{error}</span>}
            </form>
          )}
        </div>

        {/* Lista de salas */}
        <div className="rooms-list">
          {rooms.length === 0 ? (
            <div className="empty-rooms">
              <div className="empty-icon">🏠</div>
              <h3>Nenhuma sala disponível</h3>
              <p>Seja o primeiro a criar uma sala!</p>
            </div>
          ) : (
            <>
              <h2>🏠 Salas Disponíveis ({rooms.length})</h2>
              <div className="rooms-grid">
                {rooms.map((room) => (
                  <div key={room.id} className="room-card">
                    <div className="room-header">
                      <h3>{room.name}</h3>
                      <span className="users-count">
                        👥 {room.users.length}
                      </span>
                    </div>
                    
                    <div className="room-info">
                      <p><strong>Criada por:</strong> {room.createdBy}</p>
                      <p><strong>Criada em:</strong> {formatDate(room.createdAt)}</p>
                    </div>

                    {room.users.length > 0 && (
                      <div className="room-users">
                        <p><strong>Usuários online:</strong></p>
                        <div className="users-list">
                          {room.users.slice(0, 3).map((user, index) => (
                            <span key={index} className="user-tag">
                              {user.nickname}
                            </span>
                          ))}
                          {room.users.length > 3 && (
                            <span className="user-tag more">
                              +{room.users.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    <button
                      onClick={() => onJoinRoom(room.id)}
                      className="btn-join"
                      disabled={isLoading}
                    >
                      🚪 Entrar na Sala
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="rooms-footer">
          <p>💡 As salas são atualizadas automaticamente</p>
        </div>
      </div>
    </div>
  );
};

export default RoomsPage;

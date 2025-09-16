import React, { useState, useEffect, useRef } from 'react';
import type { Message, User, Room } from '../types/chat.types';
import './ChatPage.css';

interface ChatPageProps {
  room: Room;
  currentUser: User;
  messages: Message[];
  users: User[];
  onSendMessage: (message: string) => void;
  onLeaveRoom: () => void;
  onTyping: (isTyping: boolean) => void;
  typingUsers: string[];
}

/**
 * Componente principal do chat
 */
const ChatPage: React.FC<ChatPageProps> = ({
  room,
  currentUser,
  messages,
  users,
  onSendMessage,
  onLeaveRoom,
  onTyping,
  typingUsers
}) => {
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<number | undefined>();

  /**
   * Auto-scroll para a última mensagem
   */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /**
   * Envia mensagem
   */
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedMessage = newMessage.trim();
    if (!trimmedMessage) return;

    onSendMessage(trimmedMessage);
    setNewMessage('');
    
    // Para de indicar que está digitando
    if (isTyping) {
      setIsTyping(false);
      onTyping(false);
    }
  };

  /**
   * Controla indicador de digitação
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewMessage(value);

    // Gerencia indicador de digitação
    if (value.trim() && !isTyping) {
      setIsTyping(true);
      onTyping(true);
    } else if (!value.trim() && isTyping) {
      setIsTyping(false);
      onTyping(false);
    }

    // Reset do timeout de digitação
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Para de indicar digitação após 2 segundos de inatividade
    if (value.trim()) {
      typingTimeoutRef.current = window.setTimeout(() => {
        setIsTyping(false);
        onTyping(false);
      }, 2000);
    }
  };

  /**
   * Para indicador de digitação ao sair do input
   */
  const handleInputBlur = () => {
    if (isTyping) {
      setIsTyping(false);
      onTyping(false);
    }
  };

  /**
   * Formata timestamp da mensagem
   */
  const formatTime = (timestamp: string) => {
    try {
      const date = new Date(timestamp);
      return date.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return '--:--';
    }
  };

  /**
   * Confirma saída da sala
   */
  const handleLeaveRoom = () => {
    if (window.confirm('Tem certeza que deseja sair da sala?')) {
      onLeaveRoom();
    }
  };

  return (
    <div className="chat-page">
      {/* Header do chat */}
      <div className="chat-header">
        <div className="room-info">
          <h2>🏠 {room.name}</h2>
          <p>👥 {users.length} usuário{users.length !== 1 ? 's' : ''} online</p>
        </div>
        <button onClick={handleLeaveRoom} className="btn-leave">
          🚪 Sair
        </button>
      </div>

      <div className="chat-body">
        {/* Lista de usuários */}
        <div className="users-sidebar">
          <h3>👥 Usuários Online</h3>
          <div className="users-list">
            {users.map((user) => (
              <div 
                key={user.id} 
                className={`user-item ${user.id === currentUser.id ? 'current-user' : ''}`}
              >
                <span className="user-status">🟢</span>
                <span className="user-name">
                  {user.nickname}
                  {user.id === currentUser.id && ' (você)'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Área de mensagens */}
        <div className="messages-area">
          <div className="messages-container">
            {messages.length === 0 ? (
              <div className="no-messages">
                <div className="no-messages-icon">💬</div>
                <p>Nenhuma mensagem ainda.</p>
                <p>Seja o primeiro a enviar uma mensagem!</p>
              </div>
            ) : (
              messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`message ${message.type} ${
                    message.user === currentUser.nickname && message.type === 'user' 
                      ? 'own-message' 
                      : ''
                  }`}
                >
                  {message.type === 'system' ? (
                    <div className="system-message">
                      <span className="system-icon">ℹ️</span>
                      <span className="system-text">{message.message}</span>
                      <span className="message-time">{formatTime(message.timestamp)}</span>
                    </div>
                  ) : (
                    <div className="user-message">
                      <div className="message-header">
                        <span className="message-user">{message.user}</span>
                        <span className="message-time">{formatTime(message.timestamp)}</span>
                      </div>
                      <div className="message-content">{message.message}</div>
                    </div>
                  )}
                </div>
              ))
            )}
            
            {/* Indicador de digitação */}
            {typingUsers.length > 0 && (
              <div className="typing-indicator">
                <div className="typing-content">
                  <span className="typing-icon">✍️</span>
                  <span className="typing-text">
                    {typingUsers.length === 1 
                      ? `${typingUsers[0]} está digitando...`
                      : `${typingUsers.length} pessoas estão digitando...`
                    }
                  </span>
                  <div className="typing-dots">
                    <div className="dot"></div>
                    <div className="dot"></div>
                    <div className="dot"></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Formulário de envio */}
          <form onSubmit={handleSendMessage} className="message-form">
            <input
              type="text"
              value={newMessage}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              placeholder="Digite sua mensagem..."
              className="message-input"
              maxLength={500}
              autoFocus
            />
            <button 
              type="submit" 
              disabled={!newMessage.trim()}
              className="btn-send"
            >
              📨
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;

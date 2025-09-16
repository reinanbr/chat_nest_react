import { useState, useEffect, useCallback } from 'react';
import LandingPage from './components/LandingPage';
import RoomsPage from './components/RoomsPage';
import ChatPage from './components/ChatPage';
import socketService from './services/socket.service';
import type { AppState, Room, Message, User, OperationResult } from './types/chat.types';
import './App.css';

/**
 * Componente principal da aplicação de chat
 */
function App() {
  // Estados da aplicação
  const [appState, setAppState] = useState<AppState>('landing');
  const [nickname, setNickname] = useState('');
  const [rooms, setRooms] = useState<Room[]>([]);
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [roomUsers, setRoomUsers] = useState<User[]>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isConnected, setIsConnected] = useState(false);

  /**
   * Configura todos os listeners do Socket.IO
   */
  const setupSocketListeners = useCallback(() => {
    // Lista de salas
    socketService.onRoomsList((roomsList: Room[]) => {
      setRooms(roomsList);
      setIsLoading(false);
    });

    // Resultado da criação de sala
    socketService.onRoomCreated((result: OperationResult) => {
      if (result.success && result.room) {
        setRooms(prev => [...prev, result.room!]);
        setError('');
      } else {
        setError(result.error || 'Erro ao criar sala');
      }
      setIsLoading(false);
    });

    // Resultado da entrada na sala
    socketService.onJoinRoomResult((result: OperationResult) => {
      if (result.success && result.room && result.user) {
        setCurrentRoom(result.room);
        setCurrentUser(result.user);
        setAppState('chat');
        setError('');
      } else {
        setError(result.error || 'Erro ao entrar na sala');
      }
      setIsLoading(false);
    });

    // Receber mensagens
    socketService.onReceiveMessage((message: Message) => {
      setMessages(prev => [...prev, message]);
    });

    // Histórico de mensagens
    socketService.onMessageHistory((messageHistory: Message[]) => {
      setMessages(messageHistory);
    });

    // Usuários da sala atualizados
    socketService.onRoomUsersUpdated((users: User[]) => {
      setRoomUsers(users);
    });

    // Usuários digitando
    socketService.onUserTyping(({ user, isTyping }) => {
      setTypingUsers(prev => {
        if (isTyping && !prev.includes(user)) {
          return [...prev, user];
        } else if (!isTyping) {
          return prev.filter(u => u !== user);
        }
        return prev;
      });
    });

    // Erro de mensagem
    socketService.onMessageError(({ error }) => {
      setError(error);
      setTimeout(() => setError(''), 3000);
    });
  }, []);

  /**
   * Inicializa conexão Socket.IO e configura listeners
   */
  useEffect(() => {
    const initializeSocket = async () => {
      try {
        await socketService.connect();
        setIsConnected(true);
        setupSocketListeners();
      } catch (error) {
        console.error('Erro ao conectar:', error);
        setError('Erro ao conectar com o servidor. Tente novamente.');
      }
    };

    initializeSocket();

    return () => {
      socketService.removeAllListeners();
      socketService.disconnect();
    };
  }, [setupSocketListeners]);

  /**
   * Define o nickname e vai para tela de salas
   */
  const handleNicknameSet = useCallback((userNickname: string) => {
    setNickname(userNickname);
    setAppState('rooms');
    setIsLoading(true);
    socketService.getRooms();
  }, []);

  /**
   * Atualiza lista de salas
   */
  const handleRefreshRooms = useCallback(() => {
    setIsLoading(true);
    socketService.getRooms();
  }, []);

  /**
   * Cria nova sala
   */
  const handleCreateRoom = useCallback((roomName: string) => {
    setIsLoading(true);
    setError('');
    socketService.createRoom({
      name: roomName,
      createdBy: nickname
    });
  }, [nickname]);

  /**
   * Entra em uma sala
   */
  const handleJoinRoom = useCallback((roomId: string) => {
    setIsLoading(true);
    setError('');
    socketService.joinRoom({
      roomId,
      nickname
    });
  }, [nickname]);

  /**
   * Envia mensagem no chat
   */
  const handleSendMessage = useCallback((message: string) => {
    if (currentRoom && currentUser) {
      socketService.sendMessage({
        message,
        roomId: currentRoom.id,
        user: currentUser.nickname
      });
    }
  }, [currentRoom, currentUser]);

  /**
   * Indica que está digitando
   */
  const handleTyping = useCallback((isTyping: boolean) => {
    if (currentRoom && currentUser) {
      socketService.sendTyping({
        roomId: currentRoom.id,
        user: currentUser.nickname,
        isTyping
      });
    }
  }, [currentRoom, currentUser]);

  /**
   * Sai da sala atual
   */
  const handleLeaveRoom = useCallback(() => {
    setAppState('rooms');
    setCurrentRoom(null);
    setCurrentUser(null);
    setMessages([]);
    setRoomUsers([]);
    setTypingUsers([]);
    socketService.removeListener('receiveMessage');
    socketService.removeListener('messageHistory');
    socketService.removeListener('roomUsersUpdated');
    socketService.removeListener('userTyping');
    
    // Recarrega salas
    setIsLoading(true);
    socketService.getRooms();
    setupSocketListeners();
  }, [setupSocketListeners]);

  /**
   * Renderiza tela de erro de conexão
   */
  if (!isConnected) {
    return (
      <div className="connection-error">
        <div className="error-content">
          <h2>🔌 Conectando ao servidor...</h2>
          <p>Aguarde enquanto estabelecemos a conexão.</p>
          {error && (
            <div className="error-message">
              <p>{error}</p>
              <button onClick={() => window.location.reload()}>
                🔄 Tentar Novamente
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /**
   * Renderiza a tela apropriada baseada no estado
   */
  return (
    <div className="app">
      {error && (
        <div className="app-error">
          <span>{error}</span>
          <button onClick={() => setError('')}>✖️</button>
        </div>
      )}

      {appState === 'landing' && (
        <LandingPage onNicknameSet={handleNicknameSet} />
      )}

      {appState === 'rooms' && (
        <RoomsPage
          nickname={nickname}
          rooms={rooms}
          onCreateRoom={handleCreateRoom}
          onJoinRoom={handleJoinRoom}
          onRefresh={handleRefreshRooms}
          isLoading={isLoading}
        />
      )}

      {appState === 'chat' && currentRoom && currentUser && (
        <ChatPage
          room={currentRoom}
          currentUser={currentUser}
          messages={messages}
          users={roomUsers}
          onSendMessage={handleSendMessage}
          onLeaveRoom={handleLeaveRoom}
          onTyping={handleTyping}
          typingUsers={typingUsers}
        />
      )}
    </div>
  );
}

export default App;

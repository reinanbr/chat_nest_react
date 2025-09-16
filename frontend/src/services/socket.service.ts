import { io, Socket } from 'socket.io-client';
import type { 
  Room, 
  Message, 
  User, 
  CreateRoomData, 
  JoinRoomData, 
  SendMessageData, 
  TypingData,
  OperationResult 
} from '../types/chat.types';

/**
 * Serviço para gerenciar a conexão Socket.IO com o backend
 * Encapsula toda a lógica de comunicação em tempo real
 */
class SocketService {
  private socket: Socket | null = null;
  private readonly SERVER_URL = 'http://localhost:3000';

  /**
   * Conecta ao servidor Socket.IO
   */
  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.socket = io(this.SERVER_URL, {
          autoConnect: true,
          timeout: 5000,
        });

        this.socket.on('connect', () => {
          console.log('✅ Conectado ao servidor:', this.socket?.id);
          resolve();
        });

        this.socket.on('connect_error', (error) => {
          console.error('❌ Erro de conexão:', error);
          reject(error);
        });

        this.socket.on('disconnect', (reason) => {
          console.log('🔌 Desconectado do servidor:', reason);
        });

      } catch (error) {
        console.error('❌ Erro ao conectar:', error);
        reject(error);
      }
    });
  }

  /**
   * Desconecta do servidor
   */
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      console.log('🔌 Desconectado do servidor');
    }
  }

  /**
   * Verifica se está conectado
   */
  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }

  // ==================== EVENTOS DE SALAS ====================

  /**
   * Solicita lista de salas disponíveis
   */
  getRooms(): void {
    this.socket?.emit('getRooms');
  }

  /**
   * Escuta atualizações da lista de salas
   */
  onRoomsList(callback: (rooms: Room[]) => void): void {
    this.socket?.on('roomsList', callback);
  }

  /**
   * Cria uma nova sala
   */
  createRoom(data: CreateRoomData): void {
    this.socket?.emit('createRoom', data);
  }

  /**
   * Escuta resultado da criação de sala
   */
  onRoomCreated(callback: (result: OperationResult) => void): void {
    this.socket?.on('roomCreated', callback);
  }

  /**
   * Entra em uma sala
   */
  joinRoom(data: JoinRoomData): void {
    this.socket?.emit('joinRoom', data);
  }

  /**
   * Escuta resultado de entrada na sala
   */
  onJoinRoomResult(callback: (result: OperationResult) => void): void {
    this.socket?.on('joinRoomResult', callback);
  }

  // ==================== EVENTOS DE MENSAGENS ====================

  /**
   * Envia uma mensagem
   */
  sendMessage(data: SendMessageData): void {
    this.socket?.emit('sendMessage', data);
  }

  /**
   * Escuta novas mensagens
   */
  onReceiveMessage(callback: (message: Message) => void): void {
    this.socket?.on('receiveMessage', callback);
  }

  /**
   * Escuta histórico de mensagens ao entrar na sala
   */
  onMessageHistory(callback: (messages: Message[]) => void): void {
    this.socket?.on('messageHistory', callback);
  }

  /**
   * Escuta erros de mensagem
   */
  onMessageError(callback: (error: { error: string }) => void): void {
    this.socket?.on('messageError', callback);
  }

  // ==================== EVENTOS DE DIGITAÇÃO ====================

  /**
   * Indica que está digitando
   */
  sendTyping(data: TypingData): void {
    this.socket?.emit('typing', data);
  }

  /**
   * Escuta quando outros usuários estão digitando
   */
  onUserTyping(callback: (data: { user: string; isTyping: boolean }) => void): void {
    this.socket?.on('userTyping', callback);
  }

  // ==================== EVENTOS DE USUÁRIOS ====================

  /**
   * Solicita usuários de uma sala
   */
  getRoomUsers(roomId: string): void {
    this.socket?.emit('getRoomUsers', { roomId });
  }

  /**
   * Escuta atualizações de usuários online
   */
  onRoomUsersUpdated(callback: (users: User[]) => void): void {
    this.socket?.on('roomUsersUpdated', callback);
  }

  // ==================== MÉTODOS DE LIMPEZA ====================

  /**
   * Remove todos os listeners de eventos
   */
  removeAllListeners(): void {
    if (this.socket) {
      this.socket.removeAllListeners();
    }
  }

  /**
   * Remove listener específico
   */
  removeListener(eventName: string): void {
    this.socket?.off(eventName);
  }

  // ==================== ESTATÍSTICAS ====================

  /**
   * Solicita estatísticas do servidor
   */
  getStats(): void {
    this.socket?.emit('getStats');
  }

  /**
   * Escuta estatísticas do servidor
   */
  onServerStats(callback: (stats: { totalRooms: number; totalUsers: number }) => void): void {
    this.socket?.on('serverStats', callback);
  }
}

// Exporta uma instância singleton do serviço
export const socketService = new SocketService();
export default socketService;

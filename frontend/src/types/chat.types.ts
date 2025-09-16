// Interfaces compartilhadas entre frontend e backend

/**
 * Dados de um usuário conectado
 */
export interface User {
  id: string;
  nickname: string;
  roomId: string;
}

/**
 * Dados de uma sala de chat
 */
export interface Room {
  id: string;
  name: string;
  users: User[];
  createdBy: string;
  createdAt: string;
}

/**
 * Estrutura de uma mensagem de chat
 */
export interface Message {
  id: string;
  user: string;
  message: string;
  roomId: string;
  timestamp: string;
  type: 'user' | 'system';
}

/**
 * Estados da aplicação
 */
export type AppState = 'landing' | 'rooms' | 'chat';

/**
 * Props para criar uma sala
 */
export interface CreateRoomData {
  name: string;
  createdBy: string;
}

/**
 * Props para entrar em uma sala
 */
export interface JoinRoomData {
  roomId: string;
  nickname: string;
}

/**
 * Props para enviar mensagem
 */
export interface SendMessageData {
  message: string;
  roomId: string;
  user: string;
}

/**
 * Props para indicar digitação
 */
export interface TypingData {
  roomId: string;
  user: string;
  isTyping: boolean;
}

/**
 * Resultado de operações
 */
export interface OperationResult {
  success: boolean;
  error?: string;
  room?: Room;
  user?: User;
}

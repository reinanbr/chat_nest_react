// Interfaces e tipos para o sistema de chat

/**
 * Dados de um usuário conectado
 */
export interface User {
  id: string;          // ID único do socket
  nickname: string;    // Nome de usuário escolhido
  roomId: string;     // ID da sala em que está
}

/**
 * Dados de uma sala de chat
 */
export interface Room {
  id: string;          // ID único da sala
  name: string;        // Nome da sala
  users: User[];       // Lista de usuários na sala
  createdBy: string;   // Nickname de quem criou a sala
  createdAt: Date;     // Data de criação
}

/**
 * Estrutura de uma mensagem de chat
 */
export interface Message {
  id: string;          // ID único da mensagem
  user: string;        // Nickname do usuário que enviou
  message: string;     // Conteúdo da mensagem
  roomId: string;      // ID da sala
  timestamp: Date;     // Data/hora do envio
  type: 'user' | 'system'; // Tipo da mensagem
}

/**
 * Dados para criar uma nova sala
 */
export interface CreateRoomDto {
  name: string;        // Nome da sala
  createdBy: string;   // Nickname do criador
}

/**
 * Dados para entrar em uma sala
 */
export interface JoinRoomDto {
  roomId: string;      // ID da sala
  nickname: string;    // Nickname do usuário
}

/**
 * Dados para enviar uma mensagem
 */
export interface SendMessageDto {
  message: string;     // Conteúdo da mensagem
  roomId: string;      // ID da sala
  user: string;        // Nickname do usuário
}

/**
 * Dados para indicar que está digitando
 */
export interface TypingDto {
  roomId: string;      // ID da sala
  user: string;        // Nickname do usuário
  isTyping: boolean;   // Se está digitando ou parou
}

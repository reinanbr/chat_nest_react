import { Injectable } from '@nestjs/common';
import { User, Room, Message, CreateRoomDto } from './interfaces/chat.interfaces';
import { v4 as uuidv4 } from 'uuid';

/**
 * Serviço responsável por gerenciar salas, usuários e mensagens do chat
 * Mantém o estado em memória para simplicidade (em produção usar banco de dados)
 */
@Injectable()
export class ChatService {
  // Mapa de salas ativas (roomId -> Room)
  private rooms: Map<string, Room> = new Map();
  
  // Mapa de usuários conectados (socketId -> User)
  private users: Map<string, User> = new Map();
  
  // Histórico de mensagens por sala (roomId -> Message[])
  private messageHistory: Map<string, Message[]> = new Map();

  /**
   * Cria uma nova sala de chat
   */
  createRoom(createRoomDto: CreateRoomDto): Room {
    const roomId = uuidv4();
    const room: Room = {
      id: roomId,
      name: createRoomDto.name,
      users: [],
      createdBy: createRoomDto.createdBy,
      createdAt: new Date(),
    };
    
    this.rooms.set(roomId, room);
    this.messageHistory.set(roomId, []); // Inicializa histórico vazio
    
    console.log(`✅ Sala criada: ${room.name} (ID: ${roomId}) por ${createRoomDto.createdBy}`);
    return room;
  }

  /**
   * Retorna lista de todas as salas disponíveis
   */
  getAllRooms(): Room[] {
    return Array.from(this.rooms.values());
  }

  /**
   * Busca uma sala pelo ID
   */
  getRoomById(roomId: string): Room | undefined {
    return this.rooms.get(roomId);
  }

  /**
   * Adiciona um usuário a uma sala
   */
  addUserToRoom(socketId: string, nickname: string, roomId: string): User | null {
    const room = this.rooms.get(roomId);
    if (!room) {
      console.error(`❌ Sala não encontrada: ${roomId}`);
      return null;
    }

    // Remove usuário de sala anterior se existir
    this.removeUser(socketId);

    // Cria novo usuário
    const user: User = {
      id: socketId,
      nickname,
      roomId,
    };

    // Adiciona às estruturas de dados
    this.users.set(socketId, user);
    room.users.push(user);

    console.log(`👤 ${nickname} entrou na sala: ${room.name}`);
    return user;
  }

  /**
   * Remove um usuário do sistema
   */
  removeUser(socketId: string): User | null {
    const user = this.users.get(socketId);
    if (!user) return null;

    // Remove da lista de usuários
    this.users.delete(socketId);

    // Remove da sala
    const room = this.rooms.get(user.roomId);
    if (room) {
      room.users = room.users.filter(u => u.id !== socketId);
      console.log(`👋 ${user.nickname} saiu da sala: ${room.name}`);
    }

    return user;
  }

  /**
   * Busca um usuário pelo ID do socket
   */
  getUserBySocketId(socketId: string): User | undefined {
    return this.users.get(socketId);
  }

  /**
   * Retorna todos os usuários de uma sala
   */
  getRoomUsers(roomId: string): User[] {
    const room = this.rooms.get(roomId);
    return room ? room.users : [];
  }

  /**
   * Adiciona uma mensagem ao histórico e retorna ela
   */
  addMessage(user: string, message: string, roomId: string, type: 'user' | 'system' = 'user'): Message {
    const messageObj: Message = {
      id: uuidv4(),
      user,
      message,
      roomId,
      timestamp: new Date(),
      type,
    };

    // Adiciona ao histórico da sala
    const history = this.messageHistory.get(roomId) || [];
    history.push(messageObj);
    this.messageHistory.set(roomId, history);

    console.log(`💬 [${type}] ${user}: ${message} (Sala: ${roomId})`);
    return messageObj;
  }

  /**
   * Retorna o histórico de mensagens de uma sala
   */
  getRoomMessages(roomId: string): Message[] {
    return this.messageHistory.get(roomId) || [];
  }

  /**
   * Adiciona uma mensagem do sistema (entrada/saída de usuários)
   */
  addSystemMessage(message: string, roomId: string): Message {
    return this.addMessage('Sistema', message, roomId, 'system');
  }

  /**
   * Verifica se um nickname já está sendo usado na sala
   */
  isNicknameInUse(nickname: string, roomId: string): boolean {
    const room = this.rooms.get(roomId);
    if (!room) return false;
    
    return room.users.some(user => user.nickname.toLowerCase() === nickname.toLowerCase());
  }

  /**
   * Retorna estatísticas do chat
   */
  getStats(): { totalRooms: number; totalUsers: number } {
    return {
      totalRooms: this.rooms.size,
      totalUsers: this.users.size,
    };
  }
}

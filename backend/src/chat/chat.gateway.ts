import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import {
  CreateRoomDto,
  JoinRoomDto,
  SendMessageDto,
  TypingDto,
} from './interfaces/chat.interfaces';

/**
 * Gateway WebSocket para gerenciar conexões e eventos de chat em tempo real
 * Utiliza Socket.IO para comunicação bidirecional com o frontend
 */
@WebSocketGateway({
  cors: {
    origin: 'http://localhost:5173', // Permitir conexões do frontend Vite
    methods: ['GET', 'POST'],
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly chatService: ChatService) {}

  /**
   * Evento disparado quando um cliente se conecta
   */
  handleConnection(client: Socket) {
    console.log(`🔌 Cliente conectado: ${client.id}`);
  }

  /**
   * Evento disparado quando um cliente se desconecta
   */
  handleDisconnect(client: Socket) {
    console.log(`🔌 Cliente desconectado: ${client.id}`);
    
    // Remove usuário do sistema
    const user = this.chatService.removeUser(client.id);
    
    if (user) {
      // Notifica outros usuários da sala sobre a saída
      const systemMessage = this.chatService.addSystemMessage(
        `${user.nickname} saiu da sala`,
        user.roomId
      );

      // Emite mensagem do sistema para a sala
      this.server.to(user.roomId).emit('receiveMessage', systemMessage);
      
      // Atualiza lista de usuários online para a sala
      const roomUsers = this.chatService.getRoomUsers(user.roomId);
      this.server.to(user.roomId).emit('roomUsersUpdated', roomUsers);
      
      // Atualiza lista de salas para todos
      this.broadcastRoomsList();
    }
  }

  /**
   * Evento para obter lista de salas disponíveis
   */
  @SubscribeMessage('getRooms')
  handleGetRooms(@ConnectedSocket() client: Socket) {
    const rooms = this.chatService.getAllRooms();
    client.emit('roomsList', rooms);
  }

  /**
   * Evento para criar uma nova sala
   */
  @SubscribeMessage('createRoom')
  handleCreateRoom(
    @MessageBody() createRoomDto: CreateRoomDto,
    @ConnectedSocket() client: Socket,
  ) {
    try {
      // Cria a sala
      const room = this.chatService.createRoom(createRoomDto);
      
      // Emite confirmação para o cliente
      client.emit('roomCreated', { success: true, room });
      
      // Atualiza lista de salas para todos os clientes
      this.broadcastRoomsList();
      
      console.log(`🏠 Sala criada: ${room.name} por ${createRoomDto.createdBy}`);
    } catch (error) {
      console.error('❌ Erro ao criar sala:', error);
      client.emit('roomCreated', { success: false, error: 'Erro ao criar sala' });
    }
  }

  /**
   * Evento para entrar em uma sala
   */
  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @MessageBody() joinRoomDto: JoinRoomDto,
    @ConnectedSocket() client: Socket,
  ) {
    try {
      // Verifica se a sala existe
      const room = this.chatService.getRoomById(joinRoomDto.roomId);
      if (!room) {
        client.emit('joinRoomResult', { 
          success: false, 
          error: 'Sala não encontrada' 
        });
        return;
      }

      // Verifica se o nickname já está em uso na sala
      if (this.chatService.isNicknameInUse(joinRoomDto.nickname, joinRoomDto.roomId)) {
        client.emit('joinRoomResult', { 
          success: false, 
          error: 'Este nickname já está em uso nesta sala' 
        });
        return;
      }

      // Adiciona usuário à sala
      const user = this.chatService.addUserToRoom(
        client.id,
        joinRoomDto.nickname,
        joinRoomDto.roomId,
      );

      if (user) {
        // Faz o cliente entrar na sala do Socket.IO
        client.join(joinRoomDto.roomId);

        // Envia histórico de mensagens para o novo usuário
        const messages = this.chatService.getRoomMessages(joinRoomDto.roomId);
        client.emit('messageHistory', messages);

        // Confirma entrada na sala
        client.emit('joinRoomResult', { 
          success: true, 
          room,
          user 
        });

        // Notifica outros usuários sobre a entrada
        const systemMessage = this.chatService.addSystemMessage(
          `${user.nickname} entrou na sala`,
          user.roomId
        );
        
        // Emite mensagem do sistema para toda a sala
        this.server.to(user.roomId).emit('receiveMessage', systemMessage);
        
        // Atualiza lista de usuários online para a sala
        const roomUsers = this.chatService.getRoomUsers(user.roomId);
        this.server.to(user.roomId).emit('roomUsersUpdated', roomUsers);
        
        // Atualiza lista de salas para todos
        this.broadcastRoomsList();
      }
    } catch (error) {
      console.error('❌ Erro ao entrar na sala:', error);
      client.emit('joinRoomResult', { 
        success: false, 
        error: 'Erro interno do servidor' 
      });
    }
  }

  /**
   * Evento para enviar uma mensagem
   */
  @SubscribeMessage('sendMessage')
  handleSendMessage(
    @MessageBody() sendMessageDto: SendMessageDto,
    @ConnectedSocket() client: Socket,
  ) {
    try {
      // Verifica se o usuário está conectado e na sala
      const user = this.chatService.getUserBySocketId(client.id);
      if (!user || user.roomId !== sendMessageDto.roomId) {
        client.emit('messageError', { error: 'Usuário não autorizado' });
        return;
      }

      // Valida a mensagem
      if (!sendMessageDto.message.trim()) {
        client.emit('messageError', { error: 'Mensagem não pode estar vazia' });
        return;
      }

      // Adiciona a mensagem ao histórico
      const message = this.chatService.addMessage(
        sendMessageDto.user,
        sendMessageDto.message.trim(),
        sendMessageDto.roomId,
        'user'
      );

      // Emite a mensagem para todos os usuários da sala
      this.server.to(sendMessageDto.roomId).emit('receiveMessage', message);
      
    } catch (error) {
      console.error('❌ Erro ao enviar mensagem:', error);
      client.emit('messageError', { error: 'Erro ao enviar mensagem' });
    }
  }

  /**
   * Evento para indicar que está digitando
   */
  @SubscribeMessage('typing')
  handleTyping(
    @MessageBody() typingDto: TypingDto,
    @ConnectedSocket() client: Socket,
  ) {
    try {
      // Verifica se o usuário está na sala
      const user = this.chatService.getUserBySocketId(client.id);
      if (!user || user.roomId !== typingDto.roomId) {
        return;
      }

      // Emite evento de digitação para outros usuários da sala (exceto o remetente)
      client.to(typingDto.roomId).emit('userTyping', {
        user: typingDto.user,
        isTyping: typingDto.isTyping,
      });
      
    } catch (error) {
      console.error('❌ Erro no evento de digitação:', error);
    }
  }

  /**
   * Evento para obter usuários de uma sala
   */
  @SubscribeMessage('getRoomUsers')
  handleGetRoomUsers(
    @MessageBody() { roomId }: { roomId: string },
    @ConnectedSocket() client: Socket,
  ) {
    const users = this.chatService.getRoomUsers(roomId);
    client.emit('roomUsersUpdated', users);
  }

  /**
   * Método auxiliar para transmitir lista de salas para todos os clientes
   */
  private broadcastRoomsList() {
    const rooms = this.chatService.getAllRooms();
    this.server.emit('roomsList', rooms);
  }

  /**
   * Evento para obter estatísticas do servidor
   */
  @SubscribeMessage('getStats')
  handleGetStats(@ConnectedSocket() client: Socket) {
    const stats = this.chatService.getStats();
    client.emit('serverStats', stats);
  }
}

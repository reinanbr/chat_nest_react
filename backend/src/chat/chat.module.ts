import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway';
import { ChatService } from './chat.service';

/**
 * Módulo do Chat que encapsula toda a funcionalidade de chat em tempo real
 * Fornece o gateway WebSocket e o serviço de gerenciamento de chat
 */
@Module({
  providers: [
    ChatGateway,  // Gateway WebSocket para comunicação em tempo real
    ChatService,  // Serviço para gerenciar salas, usuários e mensagens
  ],
  exports: [
    ChatService,  // Exporta o serviço para uso em outros módulos se necessário
  ],
})
export class ChatModule {}

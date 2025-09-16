import { Module } from '@nestjs/common';
import { ChatModule } from './chat/chat.module';

/**
 * Módulo principal da aplicação
 * Importa todos os módulos necessários para o funcionamento do chat
 */
@Module({
  imports: [
    ChatModule, // Módulo responsável pela funcionalidade de chat
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

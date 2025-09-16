import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/**
 * Função principal para inicializar a aplicação NestJS
 */
async function bootstrap() {
  // Cria a instância da aplicação NestJS
  const app = await NestFactory.create(AppModule);
  
  // Configurar CORS para permitir comunicação com o frontend
  app.enableCors({
    origin: 'http://localhost:5173', // URL do frontend Vite
    methods: ['GET', 'POST'],
    credentials: true,
  });

  // Define a porta do servidor
  const port = process.env.PORT || 3000;
  
  // Inicia o servidor
  await app.listen(port);
  console.log(`🚀 Servidor rodando na porta ${port}`);
  console.log(`🌐 Frontend deve estar rodando em: http://localhost:5173`);
}

// Inicia a aplicação
bootstrap().catch((error) => {
  console.error('❌ Erro ao iniciar o servidor:', error);
});

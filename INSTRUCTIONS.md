# 🚀 Instruções de Execução - Chat Multiplayer

## Pré-requisitos
- Node.js (versão 18 ou superior)
- npm

## Como executar o projeto

### 1. Backend (NestJS)
```bash
# Navegue até a pasta do backend
cd backend

# Instale as dependências (só na primeira vez)
npm install

# Inicie o servidor em modo de desenvolvimento
npm run start:dev

# Ou para produção
npm run build
npm start
```

O backend estará rodando em: `http://localhost:3000`

### 2. Frontend (React + Vite)
```bash
# Navegue até a pasta do frontend (em outro terminal)
cd frontend

# Instale as dependências (só na primeira vez)
npm install

# Inicie o servidor de desenvolvimento
npm run dev

# Ou para produção
npm run build
npm run preview
```

O frontend estará rodando em: `http://localhost:5173`

## 📱 Como usar a aplicação

### 1. Página Inicial
- Acesse `http://localhost:5173`
- Digite seu nome de usuário (nick)
- Clique em "Entrar no Chat"

### 2. Tela de Salas
- **Criar Sala**: Clique em "Criar Nova Sala" e digite o nome
- **Entrar em Sala**: Clique em "Entrar na Sala" em qualquer sala disponível
- A lista de salas é atualizada automaticamente

### 3. Chat
- Digite mensagens no campo inferior
- Veja outros usuários online na barra lateral
- Observe o indicador "está digitando..."
- Use "Sair" para voltar à tela de salas

## 🛠️ Funcionalidades Implementadas

✅ **Sistema de Salas**
- Criar salas personalizadas
- Listar salas disponíveis
- Entrar/sair de salas

✅ **Chat em Tempo Real**
- Envio e recebimento de mensagens instantâneas
- Histórico de mensagens ao entrar na sala
- Mensagens do sistema (entrada/saída de usuários)

✅ **Recursos Avançados**
- Indicador de digitação em tempo real
- Lista de usuários online por sala
- Validação de nomes de usuário únicos por sala
- Interface responsiva

✅ **Tecnologias**
- **Backend**: NestJS + Socket.IO + TypeScript
- **Frontend**: React + Vite + Socket.IO Client + TypeScript

## 🏗️ Arquitetura

### Backend (NestJS)
```
backend/
├── src/
│   ├── main.ts                 # Ponto de entrada
│   ├── app.module.ts          # Módulo principal
│   └── chat/
│       ├── chat.module.ts     # Módulo do chat
│       ├── chat.service.ts    # Lógica de negócio
│       ├── chat.gateway.ts    # Gateway WebSocket
│       └── interfaces/
│           └── chat.interfaces.ts # Tipos TypeScript
├── package.json
├── tsconfig.json
└── nodemon.json
```

### Frontend (React + Vite)
```
frontend/
├── src/
│   ├── main.tsx               # Ponto de entrada
│   ├── App.tsx                # Componente principal
│   ├── components/
│   │   ├── LandingPage.tsx    # Página inicial
│   │   ├── RoomsPage.tsx      # Tela de salas
│   │   └── ChatPage.tsx       # Tela do chat
│   ├── services/
│   │   └── socket.service.ts  # Serviço Socket.IO
│   ├── types/
│   │   └── chat.types.ts      # Tipos TypeScript
│   └── styles CSS
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🔧 Comandos Úteis

### Backend
```bash
npm run start:dev    # Desenvolvimento com hot reload
npm run build        # Build para produção
npm run start       # Produção
```

### Frontend
```bash
npm run dev         # Desenvolvimento
npm run build       # Build para produção
npm run preview     # Preview da build
npm run lint        # Verificar código
```

## 🐛 Solução de Problemas

### Problema: "Erro ao conectar com o servidor"
- Verifique se o backend está rodando na porta 3000
- Confirme se não há firewall bloqueando as portas

### Problema: "CORS Error"
- O backend já está configurado para aceitar requisições do frontend
- Verifique se as URLs estão corretas nos arquivos de configuração

### Problema: "Mensagens não são recebidas em tempo real"
- Verifique a conexão de rede
- Abra o console do navegador para ver logs de erro

## 💡 Melhorias Futuras

- 🔐 Sistema de autenticação
- 💾 Persistência em banco de dados
- 📁 Upload de arquivos/imagens
- 🌙 Tema escuro/claro
- 📱 Aplicativo mobile (React Native)
- 🔔 Notificações push
- 👥 Salas privadas com senha
- 🎨 Personalização de avatares

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

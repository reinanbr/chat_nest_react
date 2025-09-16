# 💬 Chat Multiplayer - NestJS + React

Um sistema de chat em tempo real construído com NestJS (backend) e React + Vite (frontend), utilizando Socket.IO para comunicação bidirecional.

## 📸 Preview

### 🏠 Página Inicial
- Interface limpa para inserção do nickname
- Validação de nomes de usuário

### 🏢 Tela de Salas
- Listar salas disponíveis
- Criar novas salas
- Ver usuários online por sala

### 💬 Chat em Tempo Real
- Mensagens instantâneas
- Indicador de digitação
- Lista de usuários online
- Mensagens do sistema

## 🚀 Início Rápido

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd chat_nest_react
```

### 2. Execute o Backend
```bash
cd backend
npm install
npm run start:dev
```
O backend estará em: http://localhost:3000

### 3. Execute o Frontend (novo terminal)
```bash
cd frontend
npm install
npm run dev
```
O frontend estará em: http://localhost:5173

### 4. Acesse a aplicação
Abra http://localhost:5173 no navegador e comece a usar!

## 🏗️ Estrutura do Projeto

```
chat_nest_react/
├── backend/          # NestJS + Socket.IO
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   └── chat/
│   │       ├── chat.module.ts
│   │       ├── chat.service.ts
│   │       ├── chat.gateway.ts
│   │       └── interfaces/
│   └── package.json
├── frontend/         # React + Vite + TypeScript
│   ├── src/
│   │   ├── App.tsx
│   │   ├── components/
│   │   ├── services/
│   │   └── types/
│   └── package.json
├── README.md
└── INSTRUCTIONS.md   # Instruções detalhadas
```

## ✨ Funcionalidades

### Core Features
- ✅ **Salas de Chat**: Criar e entrar em salas personalizadas
- ✅ **Mensagens em Tempo Real**: Comunicação instantânea via WebSockets
- ✅ **Lista de Usuários**: Ver quem está online em cada sala
- ✅ **Indicador de Digitação**: "Fulano está digitando..."
- ✅ **Mensagens do Sistema**: Notificações de entrada/saída
- ✅ **Histórico**: Mensagens anteriores ao entrar na sala

### Recursos Técnicos
- ✅ **TypeScript**: Tipagem completa frontend e backend
- ✅ **Validação**: Nomes de usuário únicos por sala
- ✅ **Responsivo**: Interface adaptável a mobile/desktop
- ✅ **Error Handling**: Tratamento de erros e reconexão
- ✅ **Hot Reload**: Desenvolvimento com recarregamento automático

## 🛠️ Tecnologias Utilizadas

### Backend
- **NestJS** - Framework Node.js modular e escalável
- **Socket.IO** - Comunicação em tempo real
- **TypeScript** - Tipagem estática
- **UUID** - Geração de IDs únicos

### Frontend
- **React 19** - Biblioteca de interface
- **Vite** - Build tool super rápida
- **Socket.IO Client** - Cliente WebSocket
- **TypeScript** - Tipagem estática
- **CSS3** - Estilização moderna

## 📋 Scripts Disponíveis

### Backend
```bash
npm run start:dev    # Desenvolvimento com nodemon
npm run build        # Build TypeScript
npm run start        # Produção
```

### Frontend
```bash
npm run dev         # Servidor de desenvolvimento Vite
npm run build       # Build para produção
npm run preview     # Preview da build
npm run lint        # ESLint
```

## 🔧 Configuração

### Portas
- **Backend**: 3000 (configurável via PORT)
- **Frontend**: 5173 (padrão do Vite)

### CORS
O backend está configurado para aceitar requisições do frontend automaticamente.

### WebSocket Events
- `getRooms` - Solicitar lista de salas
- `createRoom` - Criar nova sala
- `joinRoom` - Entrar em sala
- `sendMessage` - Enviar mensagem
- `typing` - Indicar digitação
- `getRoomUsers` - Listar usuários da sala

## 📚 Documentação Detalhada

Para instruções completas de instalação, uso e desenvolvimento, consulte:
**[📖 INSTRUCTIONS.md](./INSTRUCTIONS.md)**

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit as mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para detalhes.

## 👨‍💻 Desenvolvido com

Projeto desenvolvido como demonstração de um sistema de chat completo utilizando as melhores práticas de desenvolvimento full-stack com TypeScript.

---

**⭐ Se este projeto foi útil, considere dar uma estrela!**

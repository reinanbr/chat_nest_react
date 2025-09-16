#!/bin/bash

# Script de inicialização rápida do Chat Multiplayer
# Executa: chmod +x start.sh && ./start.sh

echo "🚀 Iniciando Chat Multiplayer..."
echo ""

# Verifica se o Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Instale Node.js primeiro."
    exit 1
fi

# Verifica se o npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não encontrado. Instale npm primeiro."
    exit 1
fi

echo "✅ Node.js $(node --version) encontrado"
echo "✅ npm $(npm --version) encontrado"
echo ""

# Função para instalar dependências se necessário
install_if_needed() {
    if [ ! -d "node_modules" ]; then
        echo "📦 Instalando dependências em $1..."
        npm install
        echo "✅ Dependências instaladas em $1"
        echo ""
    else
        echo "✅ Dependências já instaladas em $1"
        echo ""
    fi
}

# Instalar dependências do backend
echo "🔧 Verificando backend..."
cd backend
install_if_needed "backend"

# Voltar ao diretório raiz
cd ..

# Instalar dependências do frontend
echo "🔧 Verificando frontend..."
cd frontend
install_if_needed "frontend"

# Voltar ao diretório raiz
cd ..

echo "🌟 Tudo pronto! Iniciando servidores..."
echo ""
echo "📍 Backend: http://localhost:3000"
echo "📍 Frontend: http://localhost:5173"
echo ""
echo "⚡ Pressione Ctrl+C para parar os servidores"
echo ""

# Instalar concurrently se não existir
if ! npm list concurrently &> /dev/null; then
    echo "📦 Instalando concurrently..."
    npm install concurrently
fi

# Iniciar ambos os servidores
npm run dev

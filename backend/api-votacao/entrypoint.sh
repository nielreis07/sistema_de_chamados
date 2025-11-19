#!/bin/bash

set -e

echo "🔧 Iniciando container Laravel..."
echo "📍 Diretório atual: $(pwd)"
echo "👤 Usuário: $(whoami) (UID: $(id -u), GID: $(id -g))"
echo "📁 Conteúdo do diretório:"
ls -la

# Configuração do Git
git config --global --add safe.directory /var/www/html 2>/dev/null || true

# Criar diretórios necessários (sem sudo, apenas se não existirem)
mkdir -p storage/framework/{sessions,views,cache}
mkdir -p storage/logs
mkdir -p bootstrap/cache

# Ajustar permissões apenas dos diretórios criados (sem chown, pois já somos o dono)
chmod -R 775 storage bootstrap/cache 2>/dev/null || true

# Verificar e copiar .env se necessário
if [ ! -f .env ]; then
    echo "📄 Arquivo .env não encontrado."
    if [ -f .env.example ]; then
        echo "📄 Copiando .env.example para .env..."
        cp .env.example .env
    else
        echo "⚠️ Arquivo .env.example não encontrado!"
        echo "⚠️ Criando .env vazio..."
        touch .env
    fi
fi

# Verificar se é um projeto Laravel válido
if [ ! -f artisan ]; then
    echo "❌ ERRO: Arquivo 'artisan' não encontrado!"
    echo "❌ Este não parece ser um projeto Laravel válido."
    echo "❌ Certifique-se de que o volume está montado corretamente."
    exit 1
fi

# Verificar se composer.json existe
if [ ! -f composer.json ]; then
    echo "❌ ERRO: Arquivo 'composer.json' não encontrado!"
    echo "❌ Este não parece ser um projeto PHP válido."
    exit 1
fi

# Instalação de dependências do Composer
echo "📦 Verificando dependências do Composer..."
if [ ! -d vendor ] || [ ! -f vendor/autoload.php ]; then
    echo "📁 Instalando dependências do Composer..."
    
    # Tentar com --no-dev primeiro (mais rápido)
    if ! composer install --prefer-dist --no-interaction --optimize-autoloader --no-dev 2>&1 | tee /tmp/composer.log; then
        echo "⚠️ Falha ao instalar com --no-dev, tentando com dependências de desenvolvimento..."
        composer install --prefer-dist --no-interaction --optimize-autoloader 2>&1 | tee /tmp/composer.log || {
            echo "❌ ERRO: Falha ao instalar dependências do Composer"
            cat /tmp/composer.log
            exit 1
        }
    fi
    rm -f /tmp/composer.log
else
    echo "✅ Dependências do Composer já instaladas."
fi

# Comandos Artisan (com tratamento de erros)
echo "🚀 Executando comandos do Laravel..."

# Gerar chave apenas se não existir
if ! grep -q "APP_KEY=base64:" .env 2>/dev/null; then
    echo "🔑 Gerando APP_KEY..."
    php artisan key:generate --no-interaction || true
fi

# Limpar caches antes de recriar
echo "🧹 Limpando caches..."
php artisan config:clear 2>/dev/null || true
php artisan route:clear 2>/dev/null || true
php artisan view:clear 2>/dev/null || true
php artisan cache:clear 2>/dev/null || true
php artisan event:clear 2>/dev/null || true

# Recriar caches (evitando diretórios problemáticos)
echo "💾 Recriando caches..."

# Criar arquivo temporário para excluir diretórios problemáticos do cache
export ARTISAN_CONFIG_CACHE_EXCLUDE="config/caddy"

# Tentar cachear config (ignorando se houver problemas)
if php artisan config:cache 2>&1 | tee /tmp/config-cache.log | grep -q "Permission denied"; then
    echo "⚠️ Problema de permissões detectado - executando sem cache de configuração"
    php artisan config:clear 2>/dev/null || true
    # Em produção, você deve corrigir as permissões. Em dev, podemos pular o cache.
    SKIP_CONFIG_CACHE=true
else
    if [ -s /tmp/config-cache.log ]; then
        cat /tmp/config-cache.log
    fi
    echo "✅ Configurações cacheadas"
    SKIP_CONFIG_CACHE=false
fi

rm -f /tmp/config-cache.log

# Cachear rotas (geralmente seguro)
if php artisan route:cache 2>/dev/null; then
    echo "✅ Rotas cacheadas"
else
    echo "⚠️ Pulando cache de rotas"
fi

# Cachear views (geralmente seguro)
if php artisan view:cache 2>/dev/null; then
    echo "✅ Views cacheadas"
else
    echo "⚠️ Pulando cache de views"
fi

# Aviso se o cache foi pulado
if [ "$SKIP_CONFIG_CACHE" = "true" ]; then
    echo ""
    echo "⚠️  AVISO: Cache de configuração foi desabilitado devido a problemas de permissão"
    echo "   Isso é normal em desenvolvimento, mas pode afetar a performance em produção."
    echo ""
fi

echo "✅ Inicialização concluída!"
echo ""
echo "🎯 Informações do container:"
echo "   - PHP Version: $(php -v | head -n 1)"
echo "   - Composer Version: $(composer --version --no-ansi)"
echo "   - Node Version: $(node --version)"
echo "   - NPM Version: $(npm --version)"
echo ""

# Se foi passado um comando, execute-o
if [ $# -gt 0 ]; then
    echo "🚀 Executando comando customizado: $@"
    exec "$@"
else
    # Caso contrário, inicie o PHP-FPM em foreground
    echo "🚀 Iniciando PHP-FPM em modo foreground..."
    echo "   Listening on: 0.0.0.0:9000"
    echo ""
    exec php-fpm -F -R
fi
FROM --platform=$TARGETPLATFORM php:8.3-fpm-bookworm

ARG UID=1000
ARG GID=1000
ARG NODE_VERSION=20.19.0

ENV UID=${UID}
ENV GID=${GID}
ENV DEBIAN_FRONTEND=noninteractive

RUN mkdir -p /var/www/html

WORKDIR /var/www/html

# Instalação de dependências do sistema
RUN set -ex \
    && apt-get update \
    && apt-get install -y --no-install-recommends \
    # Dependências PHP
    libpq-dev \
    libzip-dev \
    libfreetype6-dev \
    libjpeg62-turbo-dev \
    libpng-dev \
    libldap2-dev \
    libonig-dev \
    libxml2-dev \
    # Ferramentas gerais
    curl \
    ca-certificates \
    git \
    unzip \
    bash \
    sudo \
    xz-utils \
    procps \
    vim \
    # Limpeza
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Configuração do usuário e permissões
RUN set -ex \
    && delgroup dialout 2>/dev/null || true \
    && if getent group ${GID} >/dev/null 2>&1; then \
    groupmod -o -g ${GID} $(getent group ${GID} | cut -d: -f1); \
    else \
    addgroup --gid ${GID} appgroup; \
    fi \
    && if getent passwd ${UID} >/dev/null 2>&1; then \
    usermod -o -u ${UID} -g ${GID} $(getent passwd ${UID} | cut -d: -f1); \
    else \
    adduser --uid ${UID} --gid ${GID} --disabled-password --gecos "" appuser; \
    fi \
    && usermod -aG sudo appuser 2>/dev/null || true \
    && echo "appuser ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers

# Configuração do PHP-FPM
RUN set -ex \
    && { \
    echo "[www]"; \
    echo "; Pool tuning"; \
    echo "pm = dynamic"; \
    echo "pm.max_children = 50"; \
    echo "pm.start_servers = 10"; \
    echo "pm.min_spare_servers = 5"; \
    echo "pm.max_spare_servers = 15"; \
    echo "pm.max_requests = 500"; \
    echo "request_terminate_timeout = 60s"; \
    echo "pm.process_idle_timeout = 10s"; \
    echo ""; \
    echo "; Escutar em socket TCP"; \
    echo "listen = 9000"; \
    echo ""; \
    echo "; Como estamos rodando como não-root, não definimos user/group"; \
    echo "; O processo rodará com o usuário que iniciou o PHP-FPM"; \
    } > /usr/local/etc/php-fpm.d/zz-custom.conf

# Instalação de extensões PHP usando docker-php-ext-configure e docker-php-ext-install
RUN set -ex \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-configure ldap --with-libdir=lib/x86_64-linux-gnu/ \
    && docker-php-ext-install -j$(nproc) \
    bcmath \
    calendar \
    ctype \
    dba \
    zip \
    pdo \
    pdo_pgsql \
    pgsql \
    exif \
    intl \
    pcntl \
    ftp \
    gd \
    ldap \
    opcache \
    soap \
    sockets

# Instalação do Xdebug
RUN set -ex \
    && pecl install xdebug \
    && docker-php-ext-enable xdebug \
    && { \
    echo "zend_extension=xdebug.so"; \
    echo "xdebug.mode=debug"; \
    echo "xdebug.start_with_request=yes"; \
    echo "xdebug.client_host=host.docker.internal"; \
    echo "xdebug.client_port=9003"; \
    echo "xdebug.log_level=0"; \
    echo "xdebug.connect_timeout_ms=2000"; \
    } > /usr/local/etc/php/conf.d/docker-php-ext-xdebug.ini

# Configurações customizadas de PHP
RUN { \
    echo "memory_limit = 512M"; \
    echo "upload_max_filesize = 100M"; \
    echo "post_max_size = 100M"; \
    echo "max_execution_time = 300"; \
    echo "max_input_time = 300"; \
    echo "date.timezone = America/Sao_Paulo"; \
    echo ""; \
    echo "; OPcache"; \
    echo "opcache.enable = 1"; \
    echo "opcache.memory_consumption = 128"; \
    echo "opcache.interned_strings_buffer = 8"; \
    echo "opcache.max_accelerated_files = 10000"; \
    echo "opcache.revalidate_freq = 2"; \
    echo "opcache.fast_shutdown = 1"; \
    } > /usr/local/etc/php/conf.d/custom-php.ini

# Instalação do Composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer \
    && composer --version

# Instalação do Node.js
RUN set -ex \
    && ARCH=$(uname -m) \
    && if [ "$ARCH" = "x86_64" ]; then NODE_ARCH="x64"; \
    elif [ "$ARCH" = "aarch64" ]; then NODE_ARCH="arm64"; \
    else echo "Arquitetura não suportada: $ARCH" && exit 1; fi \
    && curl -fsSL "https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-${NODE_ARCH}.tar.xz" -o /tmp/node.tar.xz \
    && tar -xJf /tmp/node.tar.xz -C /usr/local --strip-components=1 \
    && rm /tmp/node.tar.xz \
    && node --version \
    && npm --version

# Atualização do npm e instalação do yarn
RUN npm install -g npm@latest \
    && npm install -g yarn \
    && npm cache clean --force

# Script de entrypoint
COPY --chmod=755 entrypoint.sh /usr/local/bin/entrypoint.sh

# Criar diretórios e ajustar permissões ANTES de trocar de usuário
RUN mkdir -p \
    storage/framework/{sessions,views,cache} \
    storage/logs \
    storage/app/public \
    bootstrap/cache \
    && chown -R appuser:appgroup \
    /var/www/html \
    /usr/local/etc/php \
    && chmod -R 775 storage bootstrap/cache

USER appuser

EXPOSE 9000

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
CMD ["php-fpm", "-F", "-R"]
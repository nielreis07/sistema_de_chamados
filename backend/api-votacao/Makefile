CONTAINER_NAME=votacao

git-hooks:
	@cp tools/pre-commit.sh .git/hooks/pre-commit
	@chmod +x .git/hooks/pre-commit

install:
	make force-recreate
	make composer-install
	make migrate
	make seed
	make clear

restart:
	docker-compose restart

up:
	docker-compose up -d && docker-compose logs --follow

down:
	docker-compose down

down-up:
	make down
	make up

bash:
	make up
	docker exec -it $(CONTAINER_NAME) sh

build:
	docker-compose build --no-cache

force-recreate:
	docker-compose up -d --force-recreate --build
	docker exec -it $(CONTAINER_NAME) chown -R www-data:www-data /var/www/bootstrap/cache
	docker exec -it $(CONTAINER_NAME) chmod -R 775 /var/www/bootstrap/cache

	docker exec -it $(CONTAINER_NAME) chown -R www-data:www-data /var/www/storage
	docker exec -it $(CONTAINER_NAME) chmod -R 775 /var/www/storage

composer-install:
	make up
	docker exec $(CONTAINER_NAME) composer install

logs:
	make up
	docker-compose logs --follow

logs-laravel:
	docker exec $(CONTAINER_NAME) tail -f storage/logs/laravel.log

clear:
	make up
	docker exec $(CONTAINER_NAME) sh -c "php artisan optimize:clear"

clear-logs-laravel:
	docker exec $(CONTAINER_NAME) sh -c "echo '' > storage/logs/laravel.log"

format:
	make up
	docker exec -t $(CONTAINER_NAME) composer lint-fix

test:
	docker exec $(CONTAINER_NAME) sh -c "php artisan test"

clear-cache-all:
	docker exec $(CONTAINER_NAME) php artisan optimize:clear
	docker exec $(CONTAINER_NAME) php artisan cache:clear
	docker exec $(CONTAINER_NAME) php artisan config:clear
	docker exec $(CONTAINER_NAME) php artisan route:clear
	docker exec $(CONTAINER_NAME) php artisan view:clear

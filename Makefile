# ==================================================================================== #
# DEPLOYMENT
# ==================================================================================== #
## build: build the application to production
.PHONY: build
build:
	@echo 'Creating a network 🌐'
	docker network create -d bridge my-net
	@echo 'Building backend image 🌱'
	docker build --tag sn_image_backend ./backend
	docker run --rm --network=my-net -d -p 11111:11111 --name backend sn_image_backend
	@echo 'Building frontend image 🍀'
	docker build --tag sn_image_frontend ./frontend/app
	docker run --rm --network=my-net -d -p 3000:3000 --name frontend sn_image_frontend

.PHONY: clean
clean:
	@echo '🧹Removing all images and attached containers🧹'
	docker stop backend frontend
	docker rmi sn_image_backend sn_image_frontend
	docker network rm my-net
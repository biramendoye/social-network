# ==================================================================================== #
# DEPLOYMENT
# ==================================================================================== #
## build: build the application to production
.PHONY: build
build:
	@echo 'Creating a network 🌐'
	docker network create -d bridge my-net
	@echo 'Building backend image 🌱'
	cd backend/
	docker build --tag sn_image_backend .
	docker run --network=my-net -d -p 11111:11111 --name backend sn_image_backend
	@echo 'Building frontend image 🍀'
	cd ../frontend/app
	docker build --tag sn_image_frontend .
	docker run --network=my-net -d -p 3000:3000 --name backend sn_image_frontend
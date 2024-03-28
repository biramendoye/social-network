MAIN_PACKAGE_PATH := ./cmd/api
BINARY_NAME := socialnetwork
DATABASE_PATH := sqlite3://socialnetwork.db
MIGRATION_FILES_PATH := ./migrations

# ==================================================================================== #
# HELPERS
# ==================================================================================== #
## help: print this help message
.PHONY: help
help:
	@echo 'Usage:'
	@sed -n 's/^##//p' ${MAKEFILE_LIST} | column -t -s ':' |  sed -e 's/^/ /'


# ==================================================================================== #
# DEVELOPMENT
# ==================================================================================== #
## test: run all tests
.PHONY: test
test:
	go test -v -race -buildvcs ./...

## run: migrate and run the cmd/api application
.PHONY: run
run: migrations/up
	go run ${MAIN_PACKAGE_PATH}

## populate: populate the database with dummy data
.PHONY:populate
populate: migrations/up
	go run ./cmd/cli


# ==================================================================================== #
# DEPLOYMENT
# ==================================================================================== #
## build: build the application to production
.PHONY: build
build: migrations/up
	@echo 'Building backend image...'
	docker build --tag soc-net-image .
	@echo 'Building frontend image...'
	docker build -t nextjs-app .
	@echo 'Running container:'
	docker run -d -p 11111:11111 --name container soc-net-image
	docker run -d -p 3000:3000 nextjs-app


# ==================================================================================== #
# SQL MIGRATIONS
# ==================================================================================== #
## migrations/new name=$1: create a new database migration
.PHONY: migrations/new
migrations/new:
	go run -tags 'sqlite3' github.com/golang-migrate/migrate/v4/cmd/migrate@latest create -seq -ext=.sql -dir=${MIGRATION_FILES_PATH} ${name}

## migrations/up: apply all up database migrations
.PHONY: migrations/up
migrations/up:
	go run -tags 'sqlite3' github.com/golang-migrate/migrate/v4/cmd/migrate@latest -path=${MIGRATION_FILES_PATH} -database="${DATABASE_PATH}" up

## migrations/down: apply all down database migrations
.PHONY: migrations/down
migrations/down:
	go run -tags 'sqlite3' github.com/golang-migrate/migrate/v4/cmd/migrate@latest -path=${MIGRATION_FILES_PATH} -database="${DATABASE_PATH}" down

## migrations/goto version=$1: migrate to a specific version number
.PHONY: migrations/goto
migrations/goto:
	go run -tags 'sqlite3' github.com/golang-migrate/migrate/v4/cmd/migrate@latest -path=${MIGRATION_FILES_PATH} -database="${DATABASE_PATH}" goto ${version}

## migrations/force version=$1: force database migration version number
.PHONY: db/migrations/force
migrations/force:
	go run -tags 'sqlite3' github.com/golang-migrate/migrate/v4/cmd/migrate@latest -path=${MIGRATION_FILES_PATH} -database="${DATABASE_PATH}" force ${version}

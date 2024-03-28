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
# QUALITY CONTROL
# ==================================================================================== #

## tidy: format code and tidy modfile
.PHONY: tidy
tidy:
	go fmt ./...
	go mod tidy -v

## audit: run quality control checks
.PHONY: audit
audit:
	go mod verify
	go vet ./...
	go run honnef.co/go/tools/cmd/staticcheck@latest -checks=all,-ST1000,-U1000 ./...
	go run golang.org/x/vuln/cmd/govulncheck@latest ./...
	go test -race -buildvcs -vet=off ./...


# ==================================================================================== #
# DEVELOPMENT
# ==================================================================================== #

## test: run all tests
.PHONY: test
test:
	go test -v -race -buildvcs ./...

## build: build the cmd/api application
.PHONY: build
build:
	GOOS=linux GOARCH=amd64 go build  -ldflags='-s' -o=/tmp/bin/${BINARY_NAME} ${MAIN_PACKAGE_PATH}
	
## run: migrate and run the cmd/api application
.PHONY: migrations/up
run:
	go run ${MAIN_PACKAGE_PATH}

## populate: populate the database with dummy data
.PHONY:populate
populate: migrations/up
	go run ./cmd/cli

## authenticate email=$1 pwd=$2: login with credential
.PHONY:authenticate
authenticate:
	go run ./cmd/cli ${email} ${pwd}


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

# syntax=docker/dockerfile:1
FROM golang:1.21

LABEL author="bindoye,sdakodo,mouhameddiouf,mongom,ialimoud" \
      version="1.0" \
      release-date="2024-03-28" \
      name="social-network-backend-rest-api" \
      vcs-url="https://learn.zone01dakar.sn/git/bindoye/forum"

# Set destination for COPY
WORKDIR /app
COPY . ./

RUN go run -tags 'sqlite3' github.com/golang-migrate/migrate/v4/cmd/migrate@latest -path=./migrations -database="sqlite3://socialnetwork.db" up
RUN CGO_ENABLED=1 GOOS=linux go build -o=bin ./cmd/api

EXPOSE 11111

CMD ["./bin"]
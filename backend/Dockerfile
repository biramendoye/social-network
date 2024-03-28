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

RUN CGO_ENABLED=1 GOOS=linux go build -o=soc-net-backend ./cmd/api

EXPOSE 11111

# Run

CMD ["/soc-net-backend"]
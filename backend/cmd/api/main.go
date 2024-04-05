package main

import (
	"flag"
	"log/slog"
	"net/http"
	"os"
	"social-network/internal/data"
	"sync"

	"github.com/gorilla/websocket"
)

type config struct {
	port         int
	dbName       string
	imagesFolder string
	hostname     string
	maxFileSize  int64
}

// Define a new application
type application struct {
	config              config
	logger              *slog.Logger
	models              data.Models
	upgrader            websocket.Upgrader
	mutex               sync.RWMutex
	clients             map[int]*websocket.Conn
	notificationClients map[int]*websocket.Conn
	notifyChan          chan notificationMessage
}

func main() {
	var (
		cfg config
		err error
	)

	flag.IntVar(&cfg.port, "port", 11111, "Web server port")
	flag.StringVar(&cfg.dbName, "db", "socialnetwork.db", "Sqlite3 database dsn")
	flag.StringVar(&cfg.imagesFolder, "images", "./images/", "images uploaded folder")
	flag.StringVar(&cfg.hostname, "host", "localhost", "server hostname")
	flag.Int64Var(&cfg.maxFileSize, "files", 10<<20, "maximum image uploaded size") //10MB
	flag.Parse()

	logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))

	app := application{
		config: cfg,
		logger: logger,
		upgrader: websocket.Upgrader{
			CheckOrigin: func(r *http.Request) bool { return true },
		},
		mutex:               sync.RWMutex{},
		clients:             make(map[int]*websocket.Conn),
		notificationClients: make(map[int]*websocket.Conn),
		notifyChan:          make(chan notificationMessage),
	}

	db, err := data.OpenDB(cfg.dbName)
	if err != nil {
		logger.Error("error when opening db", slog.String("error", err.Error()))
		panic(err)
	}
	defer db.Close()
	logger.Info("database connection pool established")

	app.models = data.NewModels(db)

	err = app.serve()
	if err != nil {
		logger.Error(err.Error())
		panic(err)
	}
}

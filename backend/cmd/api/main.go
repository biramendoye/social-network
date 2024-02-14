package main

import (
	"flag"
	"log/slog"
	"os"
	"social-network/internal/data"
	"social-network/internal/session"
)

const version = "1.0.0"

type config struct {
	port int
	db   struct {
		dbDSN string
	}
}

// Define a new application
type application struct {
	config   config
	logger   *slog.Logger
	models   data.Models
	sessions *session.Manager
}

func main() {
	var (
		cfg config
		err error
	)

	flag.IntVar(&cfg.port, "port", 11111, "Web server port")
	flag.StringVar(&cfg.db.dbDSN, "db-dsn", "socialnetwork.db", "Sqlite3 database dsn")
	flag.Parse()

	logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))

	app := application{
		config:   cfg,
		logger:   logger,
		sessions: session.NewManager("authenticatedUserID", 3600),
	}

	db, err := data.OpenDB(cfg.db.dbDSN)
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

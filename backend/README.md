# Social-network backend

## Project structure

|               |                                                                                                                       |
| ------------- | --------------------------------------------------------------------------------------------------------------------- |
| **`cmd/api`** | Your application-specific code (handlers, routing, middleware, helpers) for dealing with HTTP requests and responses. |

|                      |                                                                                          |
| -------------------- | ---------------------------------------------------------------------------------------- |
| **`internal`**       | Contains various helper packages used by the application.                                |
| `↳ internal/data/`   | Contains your database-related code (setup, connection and queries).                     |
| `↳ internal/session` | Contains helper functions for reading configuration settings from environment variables. |

## Managing SQL migrations

The `Makefile` in the project root contains commands to easily create and work with database migrations:

|                                                |                                                                                       |
| ---------------------------------------------- | ------------------------------------------------------------------------------------- |
| `$ make migrations/new name=add_example_table` | Create a new database migration in the `assets/migrations` folder.                    |
| `$ make migrations/up`                         | Apply all up migrations.                                                              |
| `$ make migrations/down`                       | Apply all down migrations.                                                            |
| `$ make migrations/goto version=N`             | Migrate up or down to a specific migration (where N is the migration version number). |
| `$ make migrations/force version=N`            | Force the database to be specific version without running any migrations.             |
| `$ make migrations/version`                    | Display the currently in-use migration version.                                       |

Hint: You can run `$ make help` at any time for a reminder of these commands.

## Admin tasks

The `Makefile` in the project root contains commands to easily run common admin tasks:

|                |                                                                                           |
| -------------- | ----------------------------------------------------------------------------------------- |
| `$ make tidy`  | Format all code using `go fmt` and tidy the `go.mod` file.                                |
| `$ make audit` | Run `go vet`, `staticheck`, `govulncheck`, execute all tests and verify required modules. |
| `$ make test`  | Run all tests.                                                                            |
| `$ make build` | Build a binary for the `cmd/api` application and store it in the `/tmp/bin` folder.       |
| `$ make run`   | Build and then run a binary for the `cmd/api` application.                                |

## Example of api requests

```bash
# new post
 curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer token_here" -d '{"content":"Ceci est un test","image":"image.jpg","status":"private"}' localhost:11111/posts/create

# list all posts
curl -H "Content-Type: application/json" -H "Authorization: Bearer G4EHOQPQ5Q5MFETOLLPPCCQSNY" 'localhost:11111/posts/list?page=1'

# list all posts created by a user
curl -H "Content-Type: application/json" -H "Authorization: Bearer G4EHOQPQ5Q5MFETOLLPPCCQSNY" 'localhost:11111/users/posts'

# list all user
curl -H "Content-Type: application/json" -H "Authorization: Bearer G4EHOQPQ5Q5MFETOLLPPCCQSNY" 'localhost:11111/users/list'

#request friendship
curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer G4EHOQPQ5Q5MFETOLLPPCCQSNY" -d '{"follower":2}' 'localhost:11111/followers'

# update status friendship
curl -X PUT -H "Content-Type: application/json" -H "Authorization: Bearer G4EHOQPQ5Q5MFETOLLPPCCQSNY" -d '{"follower":2, "status":"acc"}' 'localhost:11111/followers/status'

# followers
curl -H "Content-Type: application/json" -H "Authorization: Bearer G4EHOQPQ5Q5MFETOLLPPCCQSNY"  'localhost:11111/followers/list'
# followees
curl -H "Content-Type: application/json" -H "Authorization: Bearer G4EHOQPQ5Q5MFETOLLPPCCQSNY"  'localhost:11111/followers/list/followees'
# unfollow
curl -H "Content-Type: application/json" -H "Authorization: Bearer G4EHOQPQ5Q5MFETOLLPPCCQSNY" -d '{"user":2}' 'localhost:11111/followers/unfollow'
```

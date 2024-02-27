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
# register
curl -i -X POST \
 -H "Content-Type: application/json" \
 -d '{
"email": "example@example.com",
"password": "secretpassword",
"firstname": "John",
"lastname": "Doe",
"dob": "1990-01-01T00:00:00Z",
"avatar": "http://example.com/avatar.jpg",
"nickname": "johndoe",
"bio": "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
}' \
 localhost:11111/users/register

# login
curl -i -X POST \
 -H "Content-Type: application/json" \
 -d '{
"email": "example@example.com",
"password": "secretpassword"
}' \
 localhost:11111/users/login

# new post
 curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer NXBKPZLHBFRHLMJJHE6MXRK74M" -d '{"content":"Ceci est un test","image":"image.jpg","status":"private"}' localhost:11111/posts/create

# list all posts
curl -H "Content-Type: application/json" -H "Authorization: Bearer J2XRGQFLGQOYO3IDS5K66BXKAM" 'localhost:11111/posts/list?page=1&page_size=10'

# list all posts created by a user
curl -H "Content-Type: application/json" -H "Authorization: Bearer NXBKPZLHBFRHLMJJHE6MXRK74M" 'localhost:11111/users/posts'

# new comment
 curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer NXBKPZLHBFRHLMJJHE6MXRK74M" -d '{"content":"mon commentaire","image":"comment-image.jpg","post-id":1}' localhost:11111/comments/create

 # list comment
curl -H "Content-Type: application/json" -H "Authorization: Bearer NXBKPZLHBFRHLMJJHE6MXRK74M" localhost:11111/comments/list

 "authentication_token": {
                "token": "UYFR5FVHCOJGG5CUCSULDKPM5M",
                "expiry": "2024-02-28T01:09:13.154856083Z"
        }
```

curl -X POST -H "Content-Type: application/json" -H "Authorization: UYFR5FVHCOJGG5CUCSULDKPM5M" -d '{"content":"Ceci est un test","image":"image.jpg","status":"private"}' localhost:11111/posts/create

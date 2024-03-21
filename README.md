# Social Network

A facebook like social network

## Project structure

| FOLDERS                | DESCRIPTION                                                                                                           |
| :--------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **`cmd/api`**          | Your application-specific code (handlers, routing, middleware, helpers) for dealing with HTTP requests and responses. |
| **`internal`**         | Contains various helper packages used by the application.                                                             |
| `↳ internal/data/`     | Contains your database-related code (setup, connection and queries).                                                  |
| `↳ internal/validator` | Contains validation helper.                                                                                           |
| `↳ internal/image`     | Contains functions for image processing                                                                               |

## Resources

- Theme : https://drive.google.com/file/d/12JV4F8RRnAC-MR41heVNuhn-Pqvl_djK/view?usp=drive_link
- `NEXT.js`
- `tailwind css`
- `golang-migrate`
- `https://pkg.go.dev/github.com/gorilla/websocket`
- `https://github.com/mattn/go-sqlite3`
- `https://pkg.go.dev/golang.org/x/crypto/bcrypt`
- `https://github.com/gofrs/uuid`

## Backend Endpoints

The `Makefile` in the project root contains commands to easily create and work with database migrations:

> Hint: You can run `$ make help` at any time for a reminder of these commands.

| ENDPOINTS                                | DESCRIPTION                                                                | METHOD       |
| :--------------------------------------- | -------------------------------------------------------------------------- | ------------ |
| `/users/register`                        | Register a new user : return the user newly created                        | **_POST_**   |
| `/users/login`                           | Authenticate a user : return a new token                                   | **_POST_**   |
| `/users/posts`                           | List all post created by the authenticated user                            | **_GET_**    |
| `/users/list`                            | List all users in alphabetic order                                         | **_GET_**    |
| `/posts/create`                          | Create a new post                                                          | **_POST_**   |
| `/posts/list`                            | List all post with pagination                                              | **_GET_**    |
| `/comments/create`                       | Create a new comment                                                       | **_POST_**   |
| `/comments/list`                         | List comments of a post                                                    | **_GET_**    |
| `/followers/follow`                      | Send a request for Friendship                                              | **_POST_**   |
| `/followers/status`                      | Update the friendship status when the user accept or reject                | **_PUT_**    |
| `/followers/list`                        | Provide the users who follow your account                                  | **_GET_**    |
| `/followers/list/followees`              | Provide the list of users that you, as the account owner, choose to follow | **_GET_**    |
| `/followers/unfollow`                    | Unfollow a user                                                            | **_DELETE_** |
| `/likes`                                 | Like a post                                                                | **_POST_**   |
| `/likes/list`                            | List of posts liked by a user                                              | **_GET_**    |
| `/groups/create`                         | Create a new group of users                                                | **_POST_**   |
| `/groups/demand/member?group-id`         | send request to join a group                                               | **_GET_**    |
| `/groups/invite/member?group-id&user-id` | Send invitation                                                            | **_GET_**    |
| `/groups/accept/admin?group-id&user-id`  | Accept a new member by admin                                               | **_GET_**    |
| `/groups/accept/user?group-id`           | Accept an invitation from a group member                                   | **_POST_**   |
| `/groups/list/accepted-group`            | list all groups where a member is accepted                                 | **_GET_**    |
| `/groups/list/demand-group?group-id`     | list all groups requested to join                                          | **_GET_**    |
| `/groups/list/suggested-group?group-id`  | list all groups where a user is not present                                | **_GET_**    |
| `/messages`                              | send a message in a group chat or another person                           | **_POST_**   |
| `/messages/private`                      | retrieve all messages between two users                                    | **_GET_**    |
| `/messages/group`                        | retrieve all messages from a group chat                                    | **_GET_**    |

## Code conventions

- Nommer les handlers comme indiqué ci dessous

- Les noms des tables de la BD sont en minuscules et au pluriel

- Mettre les mots clés SQL en majuscule

## Contributions

Please feal free to create your branch with your username

## Development

To start working with the backend, run the following commands after cloning the repository

```bash
# run the application
$ make run
```

```bash
# create a folder inside cmd/cli/img
$ mkdir cmd/cli/img/{posts,users}
# add images with these names to posts folder `africa.jpg, aqsa.jpg, chatgpt.jpg, gopher.jpg, malcolm.jpg, senegal.jpg`
# add images with these names to users folder `birame.jpg, mouhamed.jpg, birame.jpg`
# populate the database with some test data
$ make populate
```

```bash
# get a token for test
$ make authenticate email=bindoye@test.com pwd=testinG321
```

> You can use these users for tests
> | EMAIL | PASSWORD |
> | ------------------------- | ------------ |
> | `bindoye@test.com` | `testinG321` |
> | `amadoutidiallo@test.com` | `testinG321` |
> | `mouhameddiouf@testcom` | `testinG321` |

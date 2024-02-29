# Social-network backend

## Project structure

| FOLDERS                | DESCRIPTION                                                                                                           |
| :--------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **`cmd/api`**          | Your application-specific code (handlers, routing, middleware, helpers) for dealing with HTTP requests and responses. |
| **`internal`**         | Contains various helper packages used by the application.                                                             |
| `↳ internal/data/`     | Contains your database-related code (setup, connection and queries).                                                  |
| `↳ internal/validator` | Contains validation helper.                                                                                           |

## Workflow

The `Makefile` in the project root contains commands to easily create and work with database migrations:

> Hint: You can run `$ make help` at any time for a reminder of these commands.

## Endpoints

| ENDPOINTS                   | DESCRIPTION                                                                | METHOD       |
| :-------------------------- | -------------------------------------------------------------------------- | ------------ |
| `/users/register`           | Register a new user : return the user newly created                        | **_POST_**   |
| `/users/login`              | Authenticate a user : return a new token                                   | **_POST_**   |
| `/users/posts`              | List all post created by the authenticated user                            | **_GET_**    |
| `/users/list`               | List all users in alphabetic order                                         | **_GET_**    |
| `/posts/create`             | Create a new post                                                          | **_POST_**   |
| `/posts/list`               | List all post with pagination                                              | **_GET_**    |
| `/comments/create`          | Create a new comment                                                       | **_POST_**   |
| `/comments/list`            | List comments of a post                                                    | **_GET_**    |
| `/followers`                | Send a request for Friendship                                              | **_POST_**   |
| `/followers/status`         | Update the friendship status when the user accept or reject                | **_PUT_**    |
| `/followers/list`           | Provide the users who follow your account                                  | **_GET_**    |
| `/followers/list/followees` | Provide the list of users that you, as the account owner, choose to follow | **_GET_**    |
| `/followers/unfollow`       | Unfollow a user                                                            | **_DELETE_** |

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
curl -X POST -H "Authorization: Bearer 5N4WC54E5JGHNMKF6AHOX46NFU" -F 'image=@../python.jpg' -F 'content=Ceci est un test' -F 'status=private' localhost:11111/posts/create
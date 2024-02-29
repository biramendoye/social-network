# Social Network

## Architecture

## Frontend

We will use `NEXT.js` to build our frontend

### Resources

    |
    -> Link of the theme we will use : https://drive.google.com/file/d/12JV4F8RRnAC-MR41heVNuhn-Pqvl_djK/view?usp=drive_link

## Backend

will be a `REST-API` in go

### Tasks

    1. Create DB tables and handlers for posts, comments and likes (CreatePostHandler, CreateCommmentHandler, GetPostDetailHandler, GetPostsHandler, GetPostComments, CreateLikeHandler, GetLikedPosts and GetLikedComments)
    2. Create DB tables and handlers for groups, groupmembers followers and events (CreateGroupHandler, GetGroupsHandler, GetGroupMembersHandler, GetUserFollowersHandler, GetUserFolloweesHandler, CreateEventsHandler)
    3. Create DB tables and handlers for chats and chatRooms (SendMessageHandler)

## Code conventions

    * Nommer les handlers comme indiqué ci dessous
    * Les noms  des tables de la BD sont en minuscules et au pluriel
    * Mettre les mots clés SQL en majuscule

## Contrinutions

Please feal free to create your branch with your username

## TESTING

To start working with the backend, run the following commands after cloning the repository

- run the application
  ```bash
  make run
  ```
- In another `terminal`, populate the database with some test data
  ```bash
  make populate
  ```
- If you need a token for test
  ```bash
  make authenticate email=bindoye@test.com pwd=testinG321
  ```

##### Test Users

|                           |              |
| ------------------------- | ------------ |
| `bindoye@test.com`        | `testinG321` |
| `amadoutidiallo@test.com` | `testinG321` |
| `mouhameddiouf@testcom`   | `testinG321` |

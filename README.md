# Social Network

## Architecture

## Frontend

We will use `NEXT.js` to build our frontend

## Backend

will be a `JSON-API` in go

### News Feed System

#### DB Design

1. Entities

   - User
   - Group: ID, name,description, timestamp
   - Post: postId, title, text, authorId, timestamp
   - Media: mediaId, url, timestamp

2. Relationships
   - **Follower-Followee**: A User can follow other Users or Entities. `(m:n)`
   - **Author-Post**: Users and Entities can generate Posts. (`1:n`; we can embed the authorId)
   - **Post-Media**: Each Post has some associated Medias. `(1:n)`

#### WorkFlows

Feed generation : When Alice ask for her news feed, the system will: 1. Get followees: retrieve the IDs of all the users/entities that Alice follows 2. Aggregate posts: retrieve latest, most pupular and relevant posts for those IDs. 3. Waterfall flow: When Alices reaches the end of those first 20 posts, another request is sent to fetch the next 20 posts.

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

# like post
curl -H "Content-Type: application/json" -H "Authorization: Bearer SZTAGWETZZGGVYLEWUF3TMMGGE" 'localhost:11111/like?post-id=1'

# list all users that liked this post
curl -H "Content-Type: application/json" -H "Authorization: Bearer SZTAGWETZZGGVYLEWUF3TMMGGE" 'localhost:11111/likes/list?post-id=1'
```
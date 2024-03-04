## Example of api requests

```bash

# register
curl -i -X POST \
 -H "Content-Type: application/json" \
 -d '{
"email": "kassa@gmail.com",
"password": "secretpassword",
"firstname": "amadou",
"lastname": "Diallo",
"dob": "1990-01-01",
"avatar": "http://example.com/avatar.jpg",
"nickname": "tidiane",
"bio": "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
}' \
 localhost:11111/users/register

curl -i -X POST \
 -H "Content-Type: application/json" \
 -d '{
"email": "birame@gmail.com",
"password": "biramendoye",
"firstname": "Birame",
"lastname": "Ndoye",
"dob": "1996-01-01",
"avatar": "http://example.com/avatar.jpg",
"nickname": "bindoye",
"bio": "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
}' \
 localhost:11111/users/register

# login
curl -i -X POST \
 -H "Content-Type: application/json" \
 -d '{
"email": "birame@gmail.com",
"password": "biramendoye"
}' \
 localhost:11111/users/login

 curl -i -X POST \
 -H "Content-Type: application/json" \
 -d '{
"email": "kassa@gmail.com",
"password": "secretpassword"
}' \
 localhost:11111/users/login

# new post
 curl -X POST -H "Authorization: Bearer 5N4WC54E5JGHNMKF6AHOX46NFU" -F 'image=@../python.jpg' -F 'content=Ceci est un test' -F 'status=private' localhost:11111/posts/create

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

# new comment
 curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer J7T2XRYLJJB25H76LBIVWVBG74" -d '{"content":"mon commentaire","image":"comment-image.jpg","post-id":1}' localhost:11111/comments/create
# update status friendship
curl -X PUT -H "Content-Type: application/json" -H "Authorization: Bearer G4EHOQPQ5Q5MFETOLLPPCCQSNY" -d '{"follower":2, "status":"acc"}' 'localhost:11111/followers/status'

 # list comment
curl -H "Content-Type: application/json" -H "Authorization: Bearer J7T2XRYLJJB25H76LBIVWVBG74" 'localhost:11111/comments/list?post-id=1'

# create new group 
# NB: utiliser postMan pour pouvoir envoyer un formulaire
 curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer S5EUJXHUH2XOAQRTE4Y2ACLE6U" -d '{"title":"Les hacker","description":"Ici on ne partage que du piratage"}' localhost:11111/groups/create

# demande pour rejoindre un groupe
curl -H "Content-Type: application/json" -H "Authorization: Bearer EQE64I6KOMVEZENL5DQ4BK56L4" 'localhost:11111/groups/demand/member?group-id=1'

```


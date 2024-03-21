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
"email": "moussa@gmail.com",
"password": "moussadiop",
"firstname": "moussa",
"lastname": "diop",
"dob": "1996-01-01",
"avatar": "http://example.com/avatar.jpg",
"nickname": "moudiop",
"bio": "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
}' \
 localhost:11111/users/register

 curl -i -X POST \
 -H "Content-Type: application/json" \
 -d '{
"email": "birame@gmail.com",
"password": "biramendoye",
"firstname": "birame",
"lastname": "ndoye",
"dob": "1996-01-01",
"avatar": "http://example.com/avatar.jpg",
"nickname": "ndoyebirame",
"bio": "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
}' \
 localhost:11111/users/register

# login
curl -i -X POST \
 -H "Content-Type: application/json" \
 -d '{
"email": "moussa@gmail.com",
"password": "moussadiop"
}' \
 localhost:11111/users/login

 

# new post
 curl -X POST -H "Authorization: Bearer 5N4WC54E5JGHNMKF6AHOX46NFU" -F 'image=@../python.jpg' -F 'content=Ceci est un test' -F 'status=private' localhost:11111/posts/create

# list all posts
curl -H "Content-Type: application/json" -H "Authorization: Bearer UXLWUQCF3WWAN4ZVLCHN2RPIME" 'localhost:11111/posts/list'

# list all posts created by a user
curl -H "Content-Type: application/json" -H "Authorization: Bearer G4EHOQPQ5Q5MFETOLLPPCCQSNY" 'localhost:11111/users/posts'

# list all user
curl -H "Content-Type: application/json" -H "Authorization: Bearer HNILWDEDSEJRBKE42EXM6QCPR4" 'localhost:11111/users/list'

# user profile
curl -H "Content-Type: application/json" -H "Authorization: Bearer CFJQXKAKGVPT4OUYJRKGDHEO4Q" 'localhost:11111/users/profile/6'

#request friendship
<<<<<<< HEAD
curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer KZTQHDCC6MA2NQ7YSLNKX4JBCM" -d '{"follower":29}' 'localhost:11111/followers/follow'
=======
curl -X POST -H "Content-Type: application/json" -H "Authorization: Bearer B3UGOA5LOGBXXTBU2DZBZMGTCA" -d '{"follower":2}' 'localhost:11111/followers/follow'
>>>>>>> origin/bindoye

# update status friendship
curl -X PUT -H "Content-Type: application/json" -H "Authorization: Bearer KZTQHDCC6MA2NQ7YSLNKX4JBCM" -d '{"follower":2, "status":"acc"}' 'localhost:11111/followers/status'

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

 curl -X POST -H "Authorization: Bearer DLQ2PBOUL5VHTMXG7QZB4IUEDU" -F 'image=@./om.png' -F 'title=Groupe 1' -F 'description=Ici on ne partage que du piratage' localhost:11111/groups/create


# demande pour rejoindre un groupe
curl -H "Content-Type: application/json" -H "Authorization: Bearer KWUP4KIUQ27XIGEI4R4W6BY3MY" 'localhost:11111/groups/demand/member?group-id=1'
# pour inviter un utilisateur à rejoindre un groupe
curl -H "Content-Type: application/json" -H "Authorization: Bearer KWUP4KIUQ27XIGEI4R4W6BY3MY" 'localhost:11111/groups/invite/member?group-id=1&guess-id=2'

#Pour accepter ou refuser um membre qui demande à inscrire à un groupe par l'admin
curl -H "Content-Type: application/json" -H "Authorization: Bearer EQE64I6KOMVEZENL5DQ4BK56L4" 'localhost:11111/groups/response/admin?group-id=1&guess-id=1&status=rejected'

#Pour qu'un utilisateur accepte  ou refuse la demande d'adhésion à un groupe
curl -H "Content-Type: application/json" -H "Authorization: Bearer EQE64I6KOMVEZENL5DQ4BK56L4" 'localhost:11111/groups/response/user?group-id=1&status=accepted'

#Pour lister les groupes suggérés par un utilisateur
curl -H "Content-Type: application/json" -H "Authorization: Bearer 2RTBIJ7CG5YF73HJVFUD3O5IOM" 'localhost:11111/groups/list/suggested-group'

#Pour lister les groupes en demand
curl -H "Content-Type: application/json" -H "Authorization: Bearer EQE64I6KOMVEZENL5DQ4BK56L4" 'localhost:11111/groups/list/demand-group'

#Pour lister les groupes acceptés par un utilisateur
curl -H "Content-Type: application/json" -H "Authorization: Bearer EQE64I6KOMVEZENL5DQ4BK56L4" 'localhost:11111/groups/list/accepted-group'

#Pour lister les membres d'un group
curl -H "Content-Type: application/json" -H "Authorization: Bearer JGXZ75YH6KXMKSGS3T4X3AYWKA" 'localhost:11111/groups/list/members?group-id=2'
```

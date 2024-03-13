-- SQLite

SELECT 
    DISTINCT 
    posts.id,
	-- posts.content,
	posts.status,
	-- posts.image_url,
	-- posts.created_at,
	posts.user_id,
	users.firstname || ' ' || users.lastname AS full_name 
	-- users.avatar 
FROM 
    posts 
JOIN 
    users ON posts.user_id = users.id 
JOIN 
    followers ON followers.target_id = users.id 
WHERE (
    posts.status = 'public' 
    OR (
        posts.status = 'private' 
        AND followers.status = 'accepted' 
        AND followers.initiator_id = 6
        )
    OR (
        posts.status <> 'public' 
        AND posts.user_id = 6
        )
    ) 
ORDER BY 
    posts.created_at DESC;

SELECT
posts.id,
posts.user_id,
posts.status,
users.firstname || ' ' || users.lastname AS full_name
FROM posts
JOIN users
ON posts.user_id = users.id
WHERE
posts.status = 'public'
OR (
    posts.user_id = 6
    AND
    posts.status <> 'public'
)
OR (
    posts.status = 'private'
    AND posts.user_id IN (
        SELECT
        followers.target_id
        FROM followers
        WHERE
        followers.status = 'accepted'
        AND
        followers.initiator_id = 6
    )
)
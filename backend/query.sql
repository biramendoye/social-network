-- SQLite

SELECT 
    posts.id,
    posts.content,
    posts.status,
    posts.image_url,
    posts.created_at,
    posts.user_id,
    users.firstname || ' ' || users.lastname AS full_name,
    users.avatar,
    COUNT(likes.post_id) AS num_likes 
FROM posts 
JOIN users 
ON posts.user_id = users.id 
LEFT JOIN likes 
ON posts.id = likes.post_id 
WHERE posts.status = 'public' 
GROUP BY posts.id

UNION ALL 

SELECT 
    posts.id,
    posts.content,
    posts.status,
    posts.image_url,
    posts.created_at,
    posts.user_id,
    users.firstname || ' ' || users.lastname AS full_name,
    users.avatar,
    COUNT(likes.post_id) AS num_likes 
FROM posts 
JOIN users 
ON posts.user_id = users.id 
LEFT JOIN likes 
ON posts.id = likes.post_id 
WHERE posts.status = 'private' AND posts.user_id IN (
    SELECT followers.target_id 
    FROM followers 
    WHERE followers.status = 'accepted' AND followers.initiator_id = 1) 
GROUP BY posts.id

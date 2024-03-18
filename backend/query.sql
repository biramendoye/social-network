-- SQLite
SELECT DISTINCT 
		IIF(f.initiator_id = 1, 'following', 'is following' ) AS relationship,
        u.id,
        u.email,
        u.firstname,
        u.lastname,
        u.date_of_birth,
        u.avatar,
        u.nickname,
        u.bio,
        u.profile_status,
        u.isonline 
        FROM users AS u 
        JOIN followers AS f 
        ON f.initiator_id = u.id OR f.target_id = u.id
        WHERE 
            (f.initiator_id = 1 OR f.target_id = 1)
            AND 
            u.id != 1

    UNION ALL

    SELECT DISTINCT 
		'follow' AS relationship,
        u.id,
        u.email,
        u.firstname,
        u.lastname,
        u.date_of_birth,
        u.avatar,
        u.nickname,
        u.bio,
        u.profile_status,
        u.isonline 
        FROM users AS u 
    WHERE u.id NOT IN(
        SELECT u.id 
        FROM users AS u
        JOIN followers AS f 
        ON f.initiator_id = u.id OR f.target_id = u.id
        WHERE f.initiator_id != 1 AND f.target_id != 1);
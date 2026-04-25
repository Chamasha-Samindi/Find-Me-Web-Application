const { pool } = require('../config/db');

class Comment {
    static async create(commentData) {
        const { text, user_id, user_name, item_id, item_type } = commentData;

        try {
            const [result] = await pool.query(
                'INSERT INTO comments (text, user_id, user_name, item_id, item_type) VALUES (?, ?, ?, ?, ?)',
                [text, user_id, user_name, item_id, item_type]
            );
            return result.insertId;
        } catch (error) {
            console.error('Error creating comment:', error);
            throw error;
        }
    }

    static async findByItem(item_id, item_type) {
        try {
            const [rows] = await pool.query(
                'SELECT * FROM comments WHERE item_id = ? AND item_type = ? ORDER BY created_at DESC',
                [item_id, item_type]
            );
            return rows;
        } catch (error) {
            console.error('Error fetching comments:', error);
            throw error;
        }
    }
}

module.exports = Comment;

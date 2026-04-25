const { pool } = require('../config/db');

class User {
    static async create(userData) {
        const { name, email, password, phone, socials } = userData;
        const facebook = socials?.facebook || null;
        const instagram = socials?.instagram || null;
        const twitter = socials?.twitter || null;

        const [result] = await pool.query(
            'INSERT INTO users (name, email, password, phone, facebook, instagram, twitter) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [name, email, password, phone, facebook, instagram, twitter]
        );
        return result.insertId;
    }

    static async findByEmail(email) {
        const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    }

    static async findById(id) {
        const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
        return rows[0];
    }

    static async update(id, userData) {
        const { name, email, password, phone, socials } = userData;
        const facebook = socials?.facebook || null;
        const instagram = socials?.instagram || null;
        const twitter = socials?.twitter || null;

        const [result] = await pool.query(
            'UPDATE users SET name=?, email=?, password=?, phone=?, facebook=?, instagram=?, twitter=? WHERE id=?',
            [name, email, password, phone, facebook, instagram, twitter, id]
        );
        return result.affectedRows > 0;
    }
}

module.exports = User;

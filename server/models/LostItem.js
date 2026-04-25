const { pool } = require('../config/db');

class LostItem {
    static async create(itemData) {
        const { user_id, title, type, location, date, description, image, contact } = itemData;

        // Handle contact info (extract phone/email if present in object or string)
        let contactPhone = '';
        let contactEmail = '';

        if (contact) {
            if (typeof contact === 'string') {
                // Try parsing if json string, else ignored
                try {
                    const c = JSON.parse(contact);
                    contactEmail = c.email || '';
                    contactPhone = c.phone || '';
                } catch (e) { }
            } else {
                contactEmail = contact.email || '';
                contactPhone = contact.phone || '';
            }
        }

        const [result] = await pool.query(
            'INSERT INTO lost_items (user_id, title, item_type, location, lost_date, description, image_url, contact_phone, contact_email) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [user_id, title, type, location, date, description, image, contactPhone, contactEmail]
        );
        return result.insertId;
    }

    static async findAll(filters = {}) {
        let sql = `
            SELECT l.*, l.image_url as image, 
                   u.name as user_name, u.phone as user_phone, u.email as user_email,
                   u.facebook, u.instagram, u.twitter
            FROM lost_items l
            LEFT JOIN users u ON l.user_id = u.id
        `;
        const params = [];

        if (filters.title || filters.type || filters.user_id) {
            sql += ' WHERE';
            const conditions = [];
            if (filters.title) {
                conditions.push(' l.title LIKE ?');
                params.push(`%${filters.title}%`);
            }
            if (filters.type) {
                conditions.push(' l.item_type = ?');
                params.push(filters.type);
            }
            if (filters.user_id) {
                conditions.push(' l.user_id = ?');
                params.push(filters.user_id);
            }
            sql += conditions.join(' AND');
        }

        sql += ' ORDER BY l.created_at DESC';

        const [rows] = await pool.query(sql, params);

        return rows.map(row => ({
            ...row,
            date: row.lost_date ? new Date(row.lost_date).toISOString().split('T')[0] : 'N/A', // Format YYYY-MM-DD
            contact: {
                phone: row.contact_phone || row.user_phone,
                email: row.contact_email || row.user_email,
                social: {
                    facebook: row.facebook,
                    instagram: row.instagram,
                    twitter: row.twitter
                }
            }
        }));
    }

    static async findById(id) {
        const sql = `
            SELECT l.*, l.image_url as image, 
                   u.name as user_name, u.phone as user_phone, u.email as user_email,
                   u.facebook, u.instagram, u.twitter
            FROM lost_items l
            LEFT JOIN users u ON l.user_id = u.id
            WHERE l.id = ?
        `;
        const [rows] = await pool.query(sql, [id]);
        if (!rows[0]) return null;

        const row = rows[0];
        return {
            ...row,
            date: row.lost_date ? new Date(row.lost_date).toISOString().split('T')[0] : 'N/A',
            contact: {
                phone: row.contact_phone || row.user_phone,
                email: row.contact_email || row.user_email,
                social: {
                    facebook: row.facebook,
                    instagram: row.instagram,
                    twitter: row.twitter
                }
            }
        };
    }

    static async update(id, itemData) {
        const { title, type, location, date, description, image, contact } = itemData;

        // Handle contact info
        let contactPhone = '';
        let contactEmail = '';

        if (contact) {
            if (typeof contact === 'string') {
                try {
                    const c = JSON.parse(contact);
                    contactEmail = c.email || '';
                    contactPhone = c.phone || '';
                } catch (e) { }
            } else {
                contactEmail = contact.email || '';
                contactPhone = contact.phone || '';
            }
        }

        let sql = 'UPDATE lost_items SET title=?, item_type=?, location=?, lost_date=?, description=?, contact_phone=?, contact_email=?';
        const params = [title, type, location, date, description, contactPhone, contactEmail];

        if (image) {
            sql += ', image_url=?';
            params.push(image);
        }

        sql += ' WHERE id=?';
        params.push(id);

        const [result] = await pool.query(sql, params);
        return result.affectedRows > 0;
    }

    static async delete(id) {
        const [result] = await pool.query('DELETE FROM lost_items WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = LostItem;

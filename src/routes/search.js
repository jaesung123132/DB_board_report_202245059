const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 제목 기반 연관 검색어 API
router.get('/related', (req, res) => {
    const keyword = req.query.keyword?.trim();

    const sql = `
    SELECT title 
    FROM border 
    WHERE title LIKE ? 
    ORDER BY updated_at DESC 
    LIMIT 10
  `;

    db.query(sql, [`%${keyword}%`], (err, results) => {
        if (err) {
            console.error('DB Error:', err);
            return res.status(500).json({ error: 'DB Error' });
        }

        res.json(results.map(row => row.title));
    });
});

// 제목 기반 검색 (콜백 방식)
router.get('/result', (req, res) => {
    const keyword = req.query.keyword?.trim();
    let sql, params;

    if (!keyword) {
        sql = `
            SELECT b.*, u.user_name
            FROM border AS b
            JOIN users AS u
            ON b.user_id = u.user_id
            ORDER BY updated_at DESC
        `;
        params = [];
    } else {
        sql = `
            SELECT b.*, u.user_name
            FROM border AS b
            JOIN users AS u
            ON b.user_id = u.user_id
            WHERE b.title LIKE ?
            ORDER BY updated_at DESC
        `;
        params = [`%${keyword}%`];
    }

    db.query(sql, params, (err, results) => {
        if (err) {
            console.error('DB Error:', err);
            return res.status(500).send('서버 오류');
        }

        res.render('searchResult', {
            posts: results,
            keyword,
            user: req.session.user || null
        });
    });
});


module.exports = router;

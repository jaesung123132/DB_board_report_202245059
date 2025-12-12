const express = require('express');
const router = express.Router();
const db = require('../config/db');

// 목록
router.get('/', (req, res) => {
    if (!req.session.user) return res.redirect('/board');

    const page = parseInt(req.query.page) || 1;
    const limit = 30;
    const offset = (page - 1) * limit;

    const countQuery = 'SELECT COUNT(*) AS total FROM border';

    db.query(countQuery, (err, countResult) => {
        if (err) throw err;

        const total = countResult[0].total;
        const totalPages = Math.ceil(total / limit);

        const listQuery = `
            SELECT 
                b.border_id,
                b.title,
                u.user_name,
                b.views,
                b.is_announcement
            FROM border AS b
            JOIN users AS u ON b.user_id = u.user_id
            ORDER BY b.is_announcement DESC, b.border_id DESC
            LIMIT ? OFFSET ?
        `;

        db.query(listQuery, [limit, offset], (err, results) => {
            if (err) throw err;

            res.render('border', {
                title: '게시판 목록',
                user: req.session.user,
                borders: results,
                currentPage: page,
                totalPages
            });
        });
    });
});

// 글쓰기 폼
router.get('/write', (req, res) => {
    if (!req.session.user) return res.redirect('/board');
    res.render('write', { user: req.session.user });
});

// 글 등록
router.post('/add', (req, res) => {
    if (!req.session.user) return res.redirect('/board');

    const { title, content } = req.body;
    const userId = req.session.user.user_id;
    const isAnnouncement = (userId === 1) ? 1 : 0;

    const query = `
        INSERT INTO border (title, content, user_id, created_at, updated_at, views, is_announcement)
        VALUES (?, ?, ?, NOW(), NOW(), 0, ?)
    `;

    db.query(query, [title, content, userId, isAnnouncement], (err) => {
        if (err) {
            console.error('DB Insert Error:', err);
            return res.status(500).send('글 등록 중 오류가 발생했습니다.');
        }
        res.redirect('/board/border');
    });
});

// 업데이트
router.get('/update/:id', (req, res) => {
    if (!req.session.user) return res.redirect('/board');
    const { id } = req.params;
    const query = `
        SELECT b.*, u.user_id, u.user_name
        FROM border AS b
        JOIN users AS u ON b.user_id = u.user_id
        WHERE b.border_id = ?
    `;
    db.query(query, [id], (err, results) => {
        if (err) throw err;
        if (results.length === 0) return res.status(404).send('게시글을 찾을 수 없습니다.');
        const post = results[0];
        res.render('update', { post, user: req.session.user });
    });
});

router.put('/update/:id', (req, res) => {
    console.log('🔥 PUT /update/:id 실행됨');
    const { title, content } = req.body;
    const { id } = req.params;
    const query = `
        UPDATE border
        SET title = ?, content = ?, updated_at = NOW()
        WHERE border_id = ?
    `;
    db.query(query, [title, content, id], (err) => {
        if (err) throw err;
        res.redirect(`/board/border/${id}`);
    });
});


// 삭제
router.get('/delete/:id', (req, res) => {
    if (!req.session.user) return res.redirect('/board');

    const { id } = req.params;
    const query = 'DELETE FROM border WHERE border_id = ? AND user_id = ?';

    db.query(query, [id, req.session.user.user_id], (err) => {
        if (err) {
            console.error('DB Error:', err);
            return res.status(500).send('DB Error');
        }
        res.redirect('/board/border');
    });
});

// 상세보기
router.get('/:id', (req, res) => {
    const { id } = req.params;

    const updateViews = 'UPDATE border SET views = views + 1 WHERE border_id = ?';
    const selectPost = `
        SELECT b.*, u.user_name
        FROM border AS b
        JOIN users AS u ON b.user_id = u.user_id
        WHERE border_id = ?
    `;

    db.query(updateViews, [id], (err) => {
        if (err) throw err;

        db.query(selectPost, [id], (err, results) => {
            if (err) throw err;
            if (results.length === 0) return res.status(404).send('게시글을 찾을 수 없습니다.');

            const post = results[0];
            res.render('borderDetail', { post, user: req.session.user });
        });
    });
});

module.exports = router;

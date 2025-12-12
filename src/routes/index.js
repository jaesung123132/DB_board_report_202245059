const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', (req, res) => {
    res.render('login');
});

router.get('/signup', (req, res) => {
    res.render('signup');
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    console.log(req.body);
    const query = 'SELECT * FROM users where email = ? AND password = ?';
    db.query(query, [email, password], (err, results) => {
        if (err) throw err;

        if (results.length > 0) {
            const user = results[0];
            req.session.user = user;

            res.redirect('/board/border');

        }
        else {
            res.render('login', { error: 'Invaild email or password' });
        }
    });
});

router.post('/signup', (req, res) => {
    const { username, email, password } = req.body;
    const query = 'INSERT INTO users (user_name, email, password) VALUES (?, ?, ?)';
    db.query(query, [username, email, password], (err, results) => {
        if (err) {

            if (err.code === 'ER_DUP_ENTRY')
                res.render('/signup', { error: 'This email is already registered.' });
            throw err;
        }
        res.redirect('/board');
    });

});

router.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.redirect('/board/border');
        }
        res.clearCookie('connect.sid');
        res.redirect('/board');
    });
});
module.exports = router;
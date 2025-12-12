// routes/users.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');

// Show register form
router.get('/register', (req, res) => {
    res.render('register.ejs', { error: null });
});

// Handle register form
router.post('/register', async (req, res, next) => {
    const db = global.db;

    let username = req.sanitize(req.body.username);
    let password = req.sanitize(req.body.password);
    let email = req.sanitize(req.body.email);
    let first_name = req.sanitize(req.body.first_name);
    let last_name = req.sanitize(req.body.last_name);

    if (!username || !password || !email || !first_name || !last_name) {
        return res.render('register.ejs', { error: "All fields are required." });
    }

    try {
        const hash = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users (username, password_hash, email, first_name, last_name)
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(sql, [username, hash, email, first_name, last_name], (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.render('register.ejs', { error: "Username or email already taken." });
                }
                return next(err);
            }

            // log them in
            req.session.userId = result.insertId;
            req.session.username = username;
            res.redirect('/');
        });
    } catch (err) {
        next(err);
    }
});

// Show login form
router.get('/login', (req, res) => {
    res.render('login.ejs', { error: null });
});

// Handle login form
router.post('/login', (req, res, next) => {
    const db = global.db;

    let username = req.sanitize(req.body.username);
    let password = req.sanitize(req.body.password);

    if (!username || !password) {
        return res.render('login.ejs', { error: "Please enter username and password." });
    }

    const sql = "SELECT * FROM users WHERE username = ? LIMIT 1";

    db.query(sql, [username], async (err, results) => {
        if (err) return next(err);

        if (results.length === 0) {
            return res.render('login.ejs', { error: "Invalid username or password." });
        }

        const user = results[0];

        try {
            const match = await bcrypt.compare(password, user.password_hash);
            if (!match) {
                return res.render('login.ejs', { error: "Invalid username or password." });
            }

            // save session
            req.session.userId = user.id;
            req.session.username = user.username;

            res.redirect('/');
        } catch (e) {
            next(e);
        }
    });
});

// Logout
router.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) return res.redirect('/');
        res.send('You are now logged out. <a href="/">Home</a>');
    });
});

module.exports = router;
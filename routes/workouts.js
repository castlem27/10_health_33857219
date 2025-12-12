// routes/workouts.js
const express = require('express');
const router = express.Router();

// if you want to protect workouts, you can re-use this
const redirectLogin = (req, res, next) => {
    if (!req.session || !req.session.userId) {
        return res.redirect('/users/login');
    }
    next();
};

// LIST WORKOUTS  --> GET /workouts
router.get('/', redirectLogin, (req, res, next) => {
    const db = global.db;
    const userId = req.session.userId;  // assume logged in

    let search = req.query.search || '';

    const sql = `
        SELECT w.*, wt.name AS workout_type
        FROM workouts w
        JOIN workout_types wt ON w.workout_type_id = wt.id
        WHERE w.user_id = ?
          AND (wt.name LIKE ? OR w.notes LIKE ?)
        ORDER BY w.date DESC
    `;

    db.query(sql, [userId, '%' + search + '%', '%' + search + '%'], (err, results) => {
        if (err) return next(err);

        res.render('workouts.ejs', {
            title: "Workouts",
            workouts: results,
            search: search
        });
    });
});

// SHOW "Add workout" form  --> GET /workouts/add
router.get('/add', redirectLogin, (req, res, next) => {
    const db = global.db;

    const sql = 'SELECT * FROM workout_types';

    db.query(sql, (err, types) => {
        if (err) return next(err);

        res.render('addworkout.ejs', {
            title: "Add Workout",
            workoutTypes: types
        });
    });
});

// HANDLE form submit       --> POST /workouts/add
router.post('/add', redirectLogin, (req, res, next) => {
    const db = global.db;

    let date = req.sanitize(req.body.date);
    let workout_type_id = req.sanitize(req.body.workout_type_id);
    let duration_minutes = req.sanitize(req.body.duration_minutes);
    let notes = req.sanitize(req.body.notes);

    const userId = req.session.userId;

    const sql = `
        INSERT INTO workouts (user_id, workout_type_id, date, duration_minutes, notes)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [userId, workout_type_id, date, duration_minutes, notes], (err, result) => {
        if (err) return next(err);
        res.redirect('/workouts');  // this now hits router.get('/') above
    });
});

module.exports = router;

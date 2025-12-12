Health Tracking Web App

This is a simple health and fitness tracking web application built using Node.js, Express, EJS, and MySQL. The purpose of the app is to let users register an account, log in, add workouts, view their workout history, and search through past entries. The design is kept clean and minimal so the focus stays on the core functionality.

Features

User registration and login

Password hashing using bcrypt

Session-based authentication

Add workouts (date, type, duration, notes)

View all workouts in a table

Search workouts by keyword

Basic clean CSS styling

About page explaining the project

Tech Stack

Backend: Node.js, Express
Frontend: EJS templates, CSS
Database: MySQL (tables: users, workouts, workout_types)
Security: bcrypt hashing, express-session, input sanitisation

Installation

Install dependencies:

npm install


Create the MySQL database:

CREATE DATABASE health;


Run your SQL setup files or manually create:

users table

workouts table

workout_types table

Update the database configuration in index.js:

user: "health_app",
password: "yourpassword",
database: "health"


Start the app:

node index.js


Visit in browser:

http://localhost:8000

File Structure
/public
    /css/styles.css
/views
    index.ejs
    about.ejs
    login.ejs
    register.ejs
    workouts.ejs
    addworkout.ejs
/routes
    main.js
    users.js
    workouts.js
index.js
README.md

Developer Notes

Make sure the MySQL user has permissions on the health database.

The “gold” test user is included for marking.

CSS is intentionally simple for a clean layout.
// Import express and ejs
var express = require ('express')
var ejs = require('ejs')
var mysql = require('mysql2');
var session = require('express-session')
const path = require('path')
const expressSanitizer = require('express-sanitizer');

// Create the express application object
const app = express()
const port = 8000

// Tell Express that we want to use EJS as the templating engine
app.set('view engine', 'ejs')

// Set up the body parser 
app.use(express.urlencoded({ extended: true }))

// Set up public folder (for css and static js)
app.use(express.static(path.join(__dirname, 'public')))

// Create an input sanitizer
app.use(expressSanitizer());

// Define our application-specific data
app.locals.appData = {appName: "Fit Fit Journal"}

//Create a session
app.use(session({
    secret: 'somerandomstuff',
    resave: false,
    saveUninitialized: false,
    cookie: {
        expires: 600000
    }
}))

// Define the database connection pool
const db = mysql.createPool({
    host: 'localhost',                 
    user: 'health_app',         
    password: 'qwertyuiop',            
    database: 'health',         
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});
global.db = db;

app.use((req, res, next) => {
    res.locals.session = req.session;
    next();
});

// Load the route handlers
const mainRoutes = require("./routes/main")
app.use('/', mainRoutes)

const usersRoutes = require('./routes/users');
app.use('/users', usersRoutes);

const workoutsRoutes = require('./routes/workouts');
app.use('/workouts', workoutsRoutes);


// Start the web app listening
app.listen(port, () => console.log(`Fitness app listening on port ${port}!`))
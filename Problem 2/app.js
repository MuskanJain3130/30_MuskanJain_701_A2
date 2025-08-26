const express = require('express');
const session = require('express-session');
const FileStore = require('session-file-store')(session);
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3001;

// Dummy user data (in real app, this would be from database)
const users = [
    {
        id: 1,
        username: 'admin',
        email: 'admin@example.com',
        password: bcrypt.hashSync('admin123', 10) // hashed password
    },
    {
        id: 2,
        username: 'user',
        email: 'user@example.com',
        password: bcrypt.hashSync('user123', 10)
    }
];

// Middleware setup
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration with file store
app.use(session({
    store: new FileStore({
        path: './sessions',
        ttl: 86400, // 1 day in seconds
        retries: 5,
        factor: 1,
        minTimeout: 50,
        maxTimeout: 100
    }),
    secret: 'your-secret-key-here',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // set to true in production with HTTPS
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to check if user is authenticated
const requireAuth = (req, res, next) => {
    if (req.session && req.session.userId) {
        return next();
    } else {
        return res.redirect('/login');
    }
};

// Routes
app.get('/', (req, res) => {
    if (req.session && req.session.userId) {
        res.redirect('/dashboard');
    } else {
        res.redirect('/login');
    }
});

app.get('/login', (req, res) => {
    if (req.session && req.session.userId) {
        return res.redirect('/dashboard');
    }
    res.render('login', { error: null });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    // Find user
    const user = users.find(u => u.username === username);
    
    if (user && bcrypt.compareSync(password, user.password)) {
        // Create session
        req.session.userId = user.id;
        req.session.username = user.username;
        req.session.email = user.email;
        
        console.log('User logged in:', user.username);
        console.log('Session ID:', req.sessionID);
        
        res.redirect('/dashboard');
    } else {
        res.render('login', { error: 'Invalid username or password' });
    }
});

app.get('/dashboard', requireAuth, (req, res) => {
    const user = {
        id: req.session.userId,
        username: req.session.username,
        email: req.session.email
    };
    
    res.render('dashboard', { 
        user: user,
        sessionId: req.sessionID
    });
});

app.get('/profile', requireAuth, (req, res) => {
    const user = users.find(u => u.id === req.session.userId);
    res.render('profile', { user: user });
});

app.post('/logout', (req, res) => {
    if (req.session) {
        console.log('User logged out:', req.session.username);
        req.session.destroy((err) => {
            if (err) {
                console.error('Error destroying session:', err);
                return res.status(500).send('Could not log out');
            }
            res.clearCookie('connect.sid'); // clear session cookie
            res.redirect('/login');
        });
    } else {
        res.redirect('/login');
    }
});

// Session info route (for debugging)
app.get('/session-info', requireAuth, (req, res) => {
    res.json({
        sessionId: req.sessionID,
        userId: req.session.userId,
        username: req.session.username,
        email: req.session.email,
        cookie: req.session.cookie
    });
});

app.listen(PORT, () => {
    console.log(`Express Login App running on http://localhost:${PORT}`);
    console.log('Session files will be stored in ./sessions directory');
});

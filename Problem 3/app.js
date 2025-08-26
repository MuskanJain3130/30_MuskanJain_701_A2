const express = require('express');
const session = require('express-session');
const RedisStore = require('connect-redis').default;
const { createClient } = require('redis');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3003;

// Create Redis client
const redisClient = createClient({
    host: 'localhost',
    port: 6379,
    // Fallback to default Redis configuration
    retry_strategy: (options) => {
        if (options.error && options.error.code === 'ECONNREFUSED') {
            // End reconnecting on a specific error and flush all commands with a individual error
            return new Error('The Redis server refused the connection');
        }
        if (options.total_retry_time > 1000 * 60 * 60) {
            // End reconnecting after a specific timeout and flush all commands with a individual error
            return new Error('Retry time exhausted');
        }
        if (options.attempt > 10) {
            // End reconnecting with built in error
            return undefined;
        }
        // reconnect after
        return Math.min(options.attempt * 100, 3000);
    }
});

// Handle Redis connection
redisClient.on('error', (err) => {
    console.error('Redis Client Error:', err);
    console.log('\n⚠️  Redis is not running! Please start Redis server first.');
    console.log('📋 See README.md for Redis installation and setup instructions.\n');
});

redisClient.on('connect', () => {
    console.log('✅ Connected to Redis server');
});

redisClient.on('ready', () => {
    console.log('🚀 Redis client is ready');
});

// Connect to Redis
redisClient.connect().catch(console.error);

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
    },
    {
        id: 3,
        username: 'redis',
        email: 'redis@example.com',
        password: bcrypt.hashSync('redis123', 10)
    }
];

// Middleware setup
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration with Redis store
app.use(session({
    store: new RedisStore({ 
        client: redisClient,
        prefix: 'express-redis-session:',
        ttl: 86400 // 1 day in seconds
    }),
    secret: 'your-redis-secret-key-here',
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
        req.session.loginTime = new Date().toISOString();
        
        console.log('User logged in:', user.username);
        console.log('Session ID:', req.sessionID);
        console.log('Session stored in Redis');
        
        res.redirect('/dashboard');
    } else {
        res.render('login', { error: 'Invalid username or password' });
    }
});

app.get('/dashboard', requireAuth, (req, res) => {
    const user = {
        id: req.session.userId,
        username: req.session.username,
        email: req.session.email,
        loginTime: req.session.loginTime
    };
    
    res.render('dashboard', { 
        user: user,
        sessionId: req.sessionID
    });
});

app.get('/profile', requireAuth, (req, res) => {
    const user = users.find(u => u.id === req.session.userId);
    res.render('profile', { 
        user: user,
        loginTime: req.session.loginTime 
    });
});

app.get('/redis-info', requireAuth, async (req, res) => {
    try {
        // Get Redis info
        const redisInfo = await redisClient.info();
        const sessionKey = `express-redis-session:${req.sessionID}`;
        const sessionData = await redisClient.get(sessionKey);
        
        res.render('redis-info', {
            redisInfo: redisInfo,
            sessionKey: sessionKey,
            sessionData: sessionData,
            user: {
                username: req.session.username,
                email: req.session.email
            }
        });
    } catch (error) {
        console.error('Error getting Redis info:', error);
        res.status(500).send('Error retrieving Redis information');
    }
});

app.post('/logout', (req, res) => {
    if (req.session) {
        const username = req.session.username;
        console.log('User logged out:', username);
        console.log('Session removed from Redis');
        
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
        loginTime: req.session.loginTime,
        cookie: req.session.cookie,
        store: 'Redis'
    });
});

// Redis status endpoint
app.get('/redis-status', (req, res) => {
    const isConnected = redisClient.isOpen;
    res.json({
        connected: isConnected,
        status: isConnected ? 'Connected' : 'Disconnected',
        host: 'localhost',
        port: 6379
    });
});

app.listen(PORT, () => {
    console.log(`\n🚀 Express Redis Session App running on http://localhost:${PORT}`);
    console.log('📊 Sessions are stored in Redis');
    console.log('🔴 Make sure Redis server is running on localhost:6379\n');
});

# Express Login Application with Redis Session Store

A complete Express.js login application demonstrating session management using Redis as an in-memory session store.

## What is Redis?

**Redis** (Remote Dictionary Server) is an open-source, in-memory data structure store that can be used as:
- Database
- Cache
- Session Store
- Message Broker

### Why Redis for Sessions?

**Advantages over file-based sessions:**
- ⚡ **Performance**: Lightning-fast in-memory storage
- 🔄 **Scalability**: Multiple servers can share the same Redis instance
- 💾 **Persistence**: Sessions survive server restarts
- 🕒 **TTL**: Built-in expiration for automatic cleanup
- 🌐 **Clustering**: Perfect for distributed applications

## Installation & Setup

### 1. Install Redis Server

**macOS (using Homebrew):**
```bash
brew install redis
brew services start redis
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install redis-server
sudo systemctl start redis-server
sudo systemctl enable redis-server
```

**Windows:**
- Download Redis from: https://github.com/microsoftarchive/redis/releases
- Or use Docker: `docker run -d -p 6379:6379 redis:alpine`

### 2. Verify Redis Installation

```bash
redis-cli ping
# Should return: PONG
```

### 3. Install Project Dependencies

```bash
cd "Problem 3"
npm install
```

### 4. Start the Application

```bash
npm start
# Or for development:
npm run dev
```

Visit: `http://localhost:3003`

## Demo Credentials

- **Admin**: username: `admin`, password: `admin123`
- **User**: username: `user`, password: `user123`
- **Redis User**: username: `redis`, password: `redis123`

## Project Structure

```
Problem 3/
├── app.js                 # Express app with Redis session config
├── package.json          # Dependencies (connect-redis, redis)
├── README.md             # This file
├── public/
│   └── css/
│       └── style.css     # Redis-themed styling
└── views/
    ├── login.ejs         # Login page with Redis status
    ├── dashboard.ejs     # Dashboard with Redis info
    ├── profile.ejs       # Profile with Redis benefits
    └── redis-info.ejs    # Detailed Redis information
```

## Key Technologies

- **Express.js**: Web framework
- **express-session**: Session middleware
- **connect-redis**: Redis session store adapter
- **redis**: Redis client for Node.js
- **bcryptjs**: Password hashing
- **EJS**: Template engine

## Redis Session Configuration

```javascript
const RedisStore = require('connect-redis').default;
const { createClient } = require('redis');

const redisClient = createClient({
    host: 'localhost',
    port: 6379
});

app.use(session({
    store: new RedisStore({ 
        client: redisClient,
        prefix: 'express-redis-session:',
        ttl: 86400 // 1 day
    }),
    secret: 'your-redis-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));
```

## Features

### Application Features
- User authentication with bcrypt
- Redis-based session storage
- Session persistence across server restarts
- Automatic session cleanup (TTL)
- Real-time Redis connection status
- Protected routes with middleware

### Redis-Specific Features
- **Redis Info Page**: View server statistics and session data
- **Session Monitoring**: See how sessions are stored in Redis
- **Redis Commands**: Learn useful Redis commands
- **Performance Comparison**: Redis vs File sessions

## Routes

- `GET /` - Home (redirects to login/dashboard)
- `GET /login` - Login page with Redis status
- `POST /login` - Process login
- `GET /dashboard` - User dashboard (protected)
- `GET /profile` - User profile (protected)
- `GET /redis-info` - Redis server information (protected)
- `POST /logout` - Logout and destroy session
- `GET /session-info` - Session details JSON (protected)
- `GET /redis-status` - Redis connection status

## Useful Redis Commands

Once logged in, you can use these Redis CLI commands:

```bash
# View all session keys
redis-cli KEYS "express-redis-session:*"

# Get specific session data
redis-cli GET "express-redis-session:SESSION_ID"

# Check session TTL (time to live)
redis-cli TTL "express-redis-session:SESSION_ID"

# Monitor Redis commands in real-time
redis-cli MONITOR

# View Redis server info
redis-cli INFO
```

## Troubleshooting

### Redis Connection Issues

1. **Check if Redis is running:**
   ```bash
   redis-cli ping
   ```

2. **Start Redis server:**
   ```bash
   # macOS
   brew services start redis
   
   # Linux
   sudo systemctl start redis-server
   ```

3. **Check Redis logs:**
   ```bash
   # macOS
   brew services info redis
   
   # Linux
   sudo journalctl -u redis-server
   ```

### Common Errors

- **ECONNREFUSED**: Redis server is not running
- **Redis Client Error**: Check Redis configuration
- **Session not persisting**: Verify Redis connection

## Redis vs File Sessions Comparison

| Feature | Redis | File Store |
|---------|-------|------------|
| **Speed** | ⚡ In-memory (ms) | 💾 Disk I/O (slower) |
| **Scalability** | 🔄 Multi-server | 🖥️ Single server |
| **Persistence** | ✅ Configurable | ✅ Always |
| **Cleanup** | 🕒 Automatic TTL | 🧹 Manual |
| **Memory Usage** | 📈 Higher | 📉 Lower |
| **Setup** | 🔧 Requires Redis | 📁 Built-in |

## Development

The application runs on port 3003 to avoid conflicts. Redis connection status is displayed on the login page, and detailed Redis information is available at `/redis-info`.

For debugging, visit `/session-info` while logged in to see session details in JSON format.

## Security Features

- Password hashing with bcrypt
- Session-based authentication
- Protected routes middleware
- Secure session cookies
- Redis connection error handling

## Author

Muskan Jain - Full Stack Development Assignment 2

---

**Note**: Make sure Redis server is running before starting the application. The app will show connection status and provide helpful error messages if Redis is unavailable.

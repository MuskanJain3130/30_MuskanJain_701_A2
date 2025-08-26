# Express Login Application with File Session Store

A complete Express.js login application that demonstrates session management using file-based session storage.

## Features

- **User Authentication**: Login/logout functionality with bcrypt password hashing
- **File Session Store**: Sessions are persisted to files on the server using `session-file-store`
- **Session Management**: Automatic session cleanup and secure session handling
- **Protected Routes**: Dashboard and profile pages require authentication
- **Responsive Design**: Modern, mobile-friendly UI
- **Demo Users**: Pre-configured test accounts

## Demo Credentials

- **Admin**: username: `admin`, password: `admin123`
- **User**: username: `user`, password: `user123`

## Installation

1. Navigate to the Problem 2 directory:
   ```bash
   cd "Problem 2"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the application:
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. Open your browser and visit: `http://localhost:3001`

## Project Structure

```
Problem 2/
├── app.js                 # Main Express application
├── package.json          # Project dependencies
├── README.md             # This file
├── sessions/             # Session files directory (auto-created)
├── public/
│   └── css/
│       └── style.css     # Application styles
└── views/
    ├── login.ejs         # Login page
    ├── dashboard.ejs     # User dashboard
    └── profile.ejs       # User profile page
```

## Key Technologies

- **Express.js**: Web application framework
- **express-session**: Session middleware
- **session-file-store**: File-based session storage
- **bcryptjs**: Password hashing
- **EJS**: Template engine
- **Bootstrap-inspired CSS**: Custom responsive styling

## Session Management

- Sessions are stored as JSON files in the `./sessions` directory
- Each session has a unique ID for security
- Sessions automatically expire after 24 hours
- Session files are cleaned up on logout
- Secure cookie configuration with httpOnly flag

## Routes

- `GET /` - Redirects to login or dashboard
- `GET /login` - Login page
- `POST /login` - Process login
- `GET /dashboard` - User dashboard (protected)
- `GET /profile` - User profile (protected)
- `POST /logout` - Logout and destroy session
- `GET /session-info` - Session details JSON (protected)

## Security Features

- Password hashing with bcrypt
- Session-based authentication
- Protected routes middleware
- Secure session cookies
- CSRF protection ready
- Input validation

## Development

The application runs on port 3001 by default. Session files are automatically created in the `./sessions` directory when users log in.

For debugging, visit `/session-info` while logged in to see session details in JSON format.

## Author

Muskan Jain - Full Stack Development Assignment 2

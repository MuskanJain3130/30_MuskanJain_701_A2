# Employee Portal - Problem 5

A modern Employee Portal with JWT authentication for leave management, built with Express.js, MongoDB, and JAM Stack frontend (HTML, CSS, JavaScript).

## Features

### 🔐 JWT Authentication
- Secure employee login with JWT tokens
- Token-based session management
- Automatic token validation and refresh
- Protected API routes

### 👤 Employee Profile
- View personal and professional information
- Employee details display
- Professional information overview
- Quick action buttons

### 📝 Leave Management
- **Apply for Leave**: Submit leave applications with date range and reason
- **Leave History**: View all submitted leave applications
- **Leave Statistics**: Track pending, approved, and rejected leaves
- **Leave Types**: Casual, Sick, Annual, Maternity, Emergency
- **Real-time Validation**: Date validation and total days calculation

### 🎨 JAM Stack Frontend
- **Static HTML**: Pure HTML pages for fast loading
- **Modern CSS**: Responsive design with CSS Grid and Flexbox
- **Vanilla JavaScript**: No framework dependencies
- **API Integration**: RESTful API communication
- **Local Storage**: Client-side token management

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Security**: bcryptjs
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Validation**: express-validator
- **Environment**: dotenv

## Prerequisites

Before running this application, ensure you have:

1. **Node.js** (v14 or higher)
2. **MongoDB** (v4.4 or higher)

### Installation Commands

```bash
# Install Node.js (if not installed)
brew install node

# Install MongoDB (if not installed)
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community
```

## Setup Instructions

### 1. Install Dependencies

```bash
cd "Problem 5"
npm install
```

### 2. Environment Configuration

The `.env` file is already configured with default values:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/employee_portal

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-for-employee-portal
JWT_EXPIRES_IN=7d

# Application Configuration
PORT=3005
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:3005
```

### 3. Start the Application

```bash
# Make sure MongoDB is running
brew services start mongodb-community

# Start the application
npm start
```

The application will be available at: `http://localhost:3005`

## Usage Guide

### Initial Setup
1. Visit `http://localhost:3005`
2. Click "Setup Demo Data" to create demo employees
3. Use the provided credentials to login

### Demo Credentials
- **Employee 1**: EMP001 / password123
- **Employee 2**: EMP002 / password123

### Employee Features

#### Profile Page
- View personal information (Employee ID, Name, Email, Phone)
- View professional information (Department, Position, Join Date, Status)
- Quick actions for leave management

#### Leave Management
- **Apply Tab**: Submit new leave applications
- **History Tab**: View all submitted applications
- **Statistics**: Track leave application status
- **Filters**: Filter leave history by status

## API Endpoints

### Authentication
- `POST /api/login` - Employee login
- `POST /api/logout` - Employee logout
- `POST /api/demo-setup` - Create demo employees

### Employee Profile
- `GET /api/profile` - Get employee profile

### Leave Management
- `POST /api/leaves` - Apply for leave
- `GET /api/leaves` - Get leave applications (with filters)
- `GET /api/leaves/stats` - Get leave statistics

### Static Pages
- `GET /` - Login page
- `GET /profile` - Employee profile page
- `GET /leaves` - Leave management page

## Database Schema

### Employee Model
```javascript
{
  empId: String,          // Unique employee ID (EMP001, EMP002, ...)
  firstName: String,
  lastName: String,
  email: String,
  password: String,       // Encrypted with bcrypt
  department: String,
  position: String,
  joinDate: Date,
  phone: String,
  status: String,         // active, inactive
  createdAt: Date,
  updatedAt: Date
}
```

### Leave Model
```javascript
{
  employeeId: String,     // Reference to Employee.empId
  employeeName: String,
  startDate: Date,
  endDate: Date,
  reason: String,
  leaveType: String,      // casual, sick, annual, maternity, emergency
  status: String,         // pending, approved, rejected
  appliedDate: Date,
  approvedBy: String,
  approvedDate: Date,
  comments: String,
  totalDays: Number,      // Calculated automatically
  createdAt: Date,
  updatedAt: Date
}
```

## JWT Authentication Flow

1. **Login**: Employee submits credentials
2. **Validation**: Server validates credentials against database
3. **Token Generation**: Server creates JWT token with employee data
4. **Client Storage**: Token stored in localStorage
5. **API Requests**: Token sent in Authorization header
6. **Token Validation**: Server validates token for protected routes
7. **Logout**: Token removed from client storage

## Security Features

- **JWT Tokens**: Secure, stateless authentication
- **Password Encryption**: bcrypt hashing for passwords
- **Token Expiration**: Configurable token expiry (7 days default)
- **Protected Routes**: Middleware authentication for API endpoints
- **Input Validation**: Server-side validation for all forms
- **CORS Configuration**: Cross-origin request security

## Frontend Architecture (JAM Stack)

### JavaScript (Client-side)
- `auth.js`: Authentication utilities and API helpers
- Vanilla JavaScript for DOM manipulation
- Fetch API for HTTP requests
- Local storage for token management

### APIs (Server-side)
- RESTful API design
- JSON responses
- JWT middleware protection
- Express.js routing

### Markup (Static HTML)
- Semantic HTML5 structure
- Progressive enhancement
- Mobile-first responsive design
- Accessibility considerations

## Leave Application Workflow

1. **Employee Login**: Authenticate with JWT
2. **Apply Leave**: Fill form with dates, type, and reason
3. **Validation**: Client and server-side validation
4. **Submission**: API call to create leave application
5. **Storage**: Leave stored in MongoDB
6. **Tracking**: Employee can view status in history

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   ```bash
   # Start MongoDB service
   brew services start mongodb-community
   
   # Check if MongoDB is running
   brew services list | grep mongodb
   ```

2. **JWT Token Issues**
   - Clear browser localStorage
   - Check token expiration in browser dev tools
   - Restart the application

3. **Port Already in Use**
   ```bash
   # Find process using port 3005
   lsof -i :3005
   
   # Kill the process
   kill -9 <PID>
   
   # Or change PORT in .env file
   ```

4. **Demo Data Issues**
   - Click "Setup Demo Data" button on login page
   - Check MongoDB connection
   - Restart application if needed

### Development Mode

```bash
# Install nodemon for development
npm install -g nodemon

# Run in development mode
npm run dev
```

## File Structure

```
Problem 5/
├── app.js                 # Main Express application
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables
├── README.md             # This file
├── middleware/
│   └── auth.js           # JWT authentication middleware
├── models/
│   └── Leave.js          # Leave MongoDB schema
└── public/
    ├── login.html        # Login page
    ├── profile.html      # Employee profile page
    ├── leaves.html       # Leave management page
    ├── css/
    │   └── style.css     # Application styles
    └── js/
        └── auth.js       # Client-side authentication utilities
```

## Key Differences from Problem 4

| Feature | Problem 4 (Admin Panel) | Problem 5 (Employee Portal) |
|---------|-------------------------|------------------------------|
| Authentication | Session-based | JWT-based |
| User Type | Admin | Employee |
| Frontend | EJS Templates | JAM Stack (HTML/CSS/JS) |
| Main Features | Employee CRUD, Salary Calc | Profile View, Leave Management |
| Database Sessions | MongoDB Store | Stateless JWT |
| Email | Employee notifications | None |

## Testing the Application

1. **Start MongoDB**: `brew services start mongodb-community`
2. **Start Application**: `npm start`
3. **Setup Demo Data**: Click button on login page
4. **Login**: Use EMP001/password123 or EMP002/password123
5. **View Profile**: Check employee information display
6. **Apply Leave**: Submit a leave application
7. **View History**: Check leave application status
8. **Logout**: Test logout functionality

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of an academic assignment and is for educational purposes only.

---

**Note**: This is Problem 5 of the Full Stack Development Assignment. The Employee Portal connects to the same MongoDB database as Problem 4 but uses JWT authentication instead of sessions.

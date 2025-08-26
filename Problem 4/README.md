# ERP Admin Panel - Problem 4

A comprehensive Employee Resource Planning (ERP) system with admin panel for managing employees, built with Express.js, MongoDB, and EJS templating.

## Features

### 🔐 Admin Authentication
- Secure admin login with session management
- Session persistence using MongoDB store
- Protected routes with authentication middleware

### 👥 Employee Management
- **CRUD Operations**: Create, Read, Update, Delete employees
- **Auto-generated Employee IDs**: Unique employee ID generation (EMP001, EMP002, etc.)
- **Password Encryption**: Secure bcrypt password hashing
- **Employee Status**: Active, Inactive, Terminated status tracking

### 💰 Salary Management
- **Salary Calculator**: Real-time salary calculation
- **Comprehensive Breakdown**: Base salary, allowances, deductions, net salary
- **Salary Components**: HRA, Medical, Transport allowances with tax deductions

### 📧 Email Notifications
- **Welcome Emails**: Automatic email to new employees with login credentials
- **Update Notifications**: Email alerts when employee information is updated
- **SMTP Integration**: Gmail SMTP support with app-specific passwords

### 🎨 Modern UI/UX
- **Responsive Design**: Mobile-first responsive interface
- **Professional Styling**: Clean, modern admin panel design
- **Interactive Elements**: Real-time salary calculation, search, filters
- **Dashboard Analytics**: Employee statistics and quick actions

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Templating**: EJS (Embedded JavaScript)
- **Authentication**: express-session with connect-mongo
- **Password Security**: bcryptjs
- **Email Service**: nodemailer
- **Validation**: express-validator
- **Environment**: dotenv

## Prerequisites

Before running this application, ensure you have:

1. **Node.js** (v14 or higher)
2. **MongoDB** (v4.4 or higher)
3. **Gmail Account** (for SMTP email service)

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
cd "Problem 4"
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/erp_system

# Session Configuration
SESSION_SECRET=your-super-secret-session-key-here

# Email Configuration (Gmail SMTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-specific-password

# Admin Credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123

# Application Configuration
PORT=3004
```

### 3. Gmail SMTP Setup

1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App-Specific Password:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
   - Use this password in `EMAIL_PASS`

### 4. Start the Application

```bash
# Make sure MongoDB is running
brew services start mongodb-community

# Start the application
npm start
```

The application will be available at: `http://localhost:3004`

## Usage Guide

### Admin Login
- **URL**: `http://localhost:3004/`
- **Username**: `admin`
- **Password**: `admin123`

### Dashboard Features
- **Employee Statistics**: Total, active, inactive, terminated counts
- **Department Breakdown**: Employee distribution by department
- **Recent Employees**: Latest additions to the system
- **Quick Actions**: Direct links to common tasks

### Employee Management

#### Adding New Employees
1. Navigate to "Add Employee" from sidebar
2. Fill in all required information:
   - Personal details (name, email, phone, DOB)
   - Job information (department, position, join date)
   - Salary components (base, allowances, deductions)
   - Address and emergency contact
3. System automatically:
   - Generates unique employee ID
   - Encrypts password
   - Calculates net salary
   - Sends welcome email

#### Managing Employees
- **View All**: List all employees with search and filters
- **View Profile**: Detailed employee information
- **Edit**: Update employee information
- **Delete**: Remove employee from system
- **Status Management**: Change employee status

### Salary Calculator
- Standalone calculator for salary computations
- Real-time calculation as you type
- Breakdown of gross and net salary components

## API Endpoints

### Authentication
- `GET /` - Login page
- `POST /login` - Admin login
- `POST /logout` - Admin logout

### Dashboard
- `GET /dashboard` - Admin dashboard

### Employee Management
- `GET /employees` - List all employees
- `GET /employees/add` - Add employee form
- `POST /employees` - Create new employee
- `GET /employees/:id` - View employee details
- `GET /employees/:id/edit` - Edit employee form
- `PUT /employees/:id` - Update employee
- `DELETE /employees/:id` - Delete employee

### Utilities
- `GET /salary-calculator` - Salary calculator page
- `POST /api/calculate-salary` - Calculate salary API

## Database Schema

### Employee Model
```javascript
{
  empId: String,          // Auto-generated (EMP001, EMP002, ...)
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  dateOfBirth: Date,
  department: String,
  position: String,
  joinDate: Date,
  salary: {
    base: Number,
    allowances: Number,
    deductions: Number,
    netSalary: Number      // Calculated automatically
  },
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String
  },
  emergencyContact: {
    name: String,
    relationship: String,
    phone: String
  },
  password: String,        // Encrypted with bcrypt
  status: String,          // active, inactive, terminated
  createdAt: Date,
  updatedAt: Date
}
```

## Security Features

- **Password Encryption**: All passwords hashed with bcrypt
- **Session Security**: Secure session management with MongoDB store
- **Input Validation**: Server-side validation for all forms
- **Authentication Middleware**: Protected routes requiring admin login
- **Environment Variables**: Sensitive data stored in .env file

## Email Templates

The system includes professional email templates for:
- **Welcome Email**: Sent to new employees with login credentials
- **Update Notification**: Sent when employee information changes

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   ```bash
   # Start MongoDB service
   brew services start mongodb-community
   
   # Check if MongoDB is running
   brew services list | grep mongodb
   ```

2. **Email Not Sending**
   - Verify Gmail SMTP credentials in `.env`
   - Ensure App-Specific Password is used (not regular password)
   - Check if 2FA is enabled on Gmail account

3. **Port Already in Use**
   ```bash
   # Find process using port 3004
   lsof -i :3004
   
   # Kill the process
   kill -9 <PID>
   
   # Or change PORT in .env file
   ```

4. **Session Issues**
   - Clear browser cookies
   - Restart the application
   - Check MongoDB connection

### Development Mode

```bash
# Install nodemon for development
npm install -g nodemon

# Run in development mode
nodemon app.js
```

## File Structure

```
Problem 4/
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables
├── README.md             # This file
├── models/
│   └── Employee.js       # Employee MongoDB schema
├── utils/
│   └── emailService.js   # Email sending utilities
├── views/
│   ├── login.ejs         # Admin login page
│   ├── dashboard.ejs     # Admin dashboard
│   ├── salary-calculator.ejs # Salary calculator
│   ├── 404.ejs          # Error page
│   ├── partials/
│   │   ├── header.ejs    # Header component
│   │   └── sidebar.ejs   # Sidebar navigation
│   └── employees/
│       ├── list.ejs      # Employee list
│       ├── add.ejs       # Add employee form
│       ├── edit.ejs      # Edit employee form
│       └── view.ejs      # Employee profile
└── public/
    └── css/
        └── style.css     # Application styles
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of an academic assignment and is for educational purposes only.

---

**Note**: This is Problem 4 of the Full Stack Development Assignment. Make sure MongoDB is running before starting the application.

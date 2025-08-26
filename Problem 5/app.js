const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');
const { body, validationResult } = require('express-validator');
require('dotenv').config();

const { authenticateToken, generateToken } = require('./middleware/auth');
const Leave = require('./models/Leave');

const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3005',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Employee Schema (simplified for this portal)
const employeeSchema = new mongoose.Schema({
    empId: { type: String, unique: true, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    department: { type: String, required: true },
    position: { type: String, required: true },
    joinDate: { type: Date, required: true },
    phone: String,
    status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

const Employee = mongoose.model('Employee', employeeSchema);

// Serve static HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/profile', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'profile.html'));
});

app.get('/leaves', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'leaves.html'));
});

// Authentication Routes
app.post('/api/login', [
    body('empId').notEmpty().withMessage('Employee ID is required'),
    body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }

        const { empId, password } = req.body;

        // Find employee
        const employee = await Employee.findOne({ empId, status: 'active' });
        if (!employee) {
            return res.status(401).json({
                success: false,
                message: 'Invalid employee ID or password'
            });
        }

        // Check password
        const isValidPassword = await bcrypt.compare(password, employee.password);
        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                message: 'Invalid employee ID or password'
            });
        }

        // Generate JWT token
        const token = generateToken({
            empId: employee.empId,
            email: employee.email,
            name: `${employee.firstName} ${employee.lastName}`,
            department: employee.department,
            position: employee.position
        });

        res.json({
            success: true,
            message: 'Login successful',
            token,
            employee: {
                empId: employee.empId,
                name: `${employee.firstName} ${employee.lastName}`,
                email: employee.email,
                department: employee.department,
                position: employee.position,
                joinDate: employee.joinDate,
                phone: employee.phone
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// Get Employee Profile
app.get('/api/profile', authenticateToken, async (req, res) => {
    try {
        const employee = await Employee.findOne({ empId: req.user.empId }).select('-password');
        if (!employee) {
            return res.status(404).json({
                success: false,
                message: 'Employee not found'
            });
        }

        res.json({
            success: true,
            employee: {
                empId: employee.empId,
                name: `${employee.firstName} ${employee.lastName}`,
                email: employee.email,
                department: employee.department,
                position: employee.position,
                joinDate: employee.joinDate,
                phone: employee.phone,
                status: employee.status
            }
        });
    } catch (error) {
        console.error('Profile fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// Leave Management Routes

// Apply for Leave
app.post('/api/leaves', authenticateToken, [
    body('startDate').isISO8601().withMessage('Valid start date is required'),
    body('endDate').isISO8601().withMessage('Valid end date is required'),
    body('reason').notEmpty().trim().withMessage('Reason is required'),
    body('leaveType').isIn(['sick', 'casual', 'annual', 'maternity', 'emergency']).withMessage('Valid leave type is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }

        const { startDate, endDate, reason, leaveType } = req.body;

        // Validate date range
        const start = new Date(startDate);
        const end = new Date(endDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (start < today) {
            return res.status(400).json({
                success: false,
                message: 'Start date cannot be in the past'
            });
        }

        if (end < start) {
            return res.status(400).json({
                success: false,
                message: 'End date cannot be before start date'
            });
        }

        // Create leave application
        const leave = new Leave({
            employeeId: req.user.empId,
            employeeName: req.user.name,
            startDate: start,
            endDate: end,
            reason,
            leaveType
        });

        await leave.save();

        res.status(201).json({
            success: true,
            message: 'Leave application submitted successfully',
            leave: {
                id: leave._id,
                startDate: leave.startDate,
                endDate: leave.endDate,
                reason: leave.reason,
                leaveType: leave.leaveType,
                status: leave.status,
                totalDays: leave.totalDays,
                appliedDate: leave.appliedDate
            }
        });

    } catch (error) {
        console.error('Leave application error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// Get Employee's Leave Applications
app.get('/api/leaves', authenticateToken, async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;
        const skip = (page - 1) * limit;

        let query = { employeeId: req.user.empId };
        if (status && status !== 'all') {
            query.status = status;
        }

        const leaves = await Leave.find(query)
            .sort({ appliedDate: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Leave.countDocuments(query);

        res.json({
            success: true,
            leaves: leaves.map(leave => ({
                id: leave._id,
                startDate: leave.startDate,
                endDate: leave.endDate,
                reason: leave.reason,
                leaveType: leave.leaveType,
                status: leave.status,
                totalDays: leave.totalDays,
                appliedDate: leave.appliedDate,
                approvedBy: leave.approvedBy,
                approvedDate: leave.approvedDate,
                comments: leave.comments
            })),
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / limit),
                totalItems: total,
                itemsPerPage: parseInt(limit)
            }
        });

    } catch (error) {
        console.error('Leaves fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// Get Leave Statistics
app.get('/api/leaves/stats', authenticateToken, async (req, res) => {
    try {
        const stats = await Leave.aggregate([
            { $match: { employeeId: req.user.empId } },
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                    totalDays: { $sum: '$totalDays' }
                }
            }
        ]);

        const result = {
            total: 0,
            pending: 0,
            approved: 0,
            rejected: 0,
            totalDaysApplied: 0,
            totalDaysApproved: 0
        };

        stats.forEach(stat => {
            result.total += stat.count;
            result[stat._id] = stat.count;
            result.totalDaysApplied += stat.totalDays;
            if (stat._id === 'approved') {
                result.totalDaysApproved = stat.totalDays;
            }
        });

        res.json({
            success: true,
            stats: result
        });

    } catch (error) {
        console.error('Leave stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// Logout (client-side token removal)
app.post('/api/logout', authenticateToken, (req, res) => {
    res.json({
        success: true,
        message: 'Logged out successfully'
    });
});

// Create demo employees for testing
app.post('/api/demo-setup', async (req, res) => {
    try {
        // Check if demo employees already exist
        const existingEmployee = await Employee.findOne({ empId: 'EMP001' });
        if (existingEmployee) {
            return res.json({
                success: true,
                message: 'Demo employees already exist',
                credentials: [
                    { empId: 'EMP001', password: 'password123' },
                    { empId: 'EMP002', password: 'password123' }
                ]
            });
        }

        // Create demo employees
        const demoEmployees = [
            {
                empId: 'EMP001',
                firstName: 'John',
                lastName: 'Doe',
                email: 'john.doe@company.com',
                password: await bcrypt.hash('password123', 10),
                department: 'IT',
                position: 'Software Developer',
                joinDate: new Date('2023-01-15'),
                phone: '+91-9876543210'
            },
            {
                empId: 'EMP002',
                firstName: 'Jane',
                lastName: 'Smith',
                email: 'jane.smith@company.com',
                password: await bcrypt.hash('password123', 10),
                department: 'HR',
                position: 'HR Manager',
                joinDate: new Date('2022-06-01'),
                phone: '+91-9876543211'
            }
        ];

        await Employee.insertMany(demoEmployees);

        res.json({
            success: true,
            message: 'Demo employees created successfully',
            credentials: [
                { empId: 'EMP001', password: 'password123' },
                { empId: 'EMP002', password: 'password123' }
            ]
        });

    } catch (error) {
        console.error('Demo setup error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!'
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

const PORT = process.env.PORT || 3005;
app.listen(PORT, () => {
    console.log(`🚀 Employee Portal running on http://localhost:${PORT}`);
    console.log(`📱 Frontend available at http://localhost:${PORT}`);
    console.log(`🔧 API endpoints available at http://localhost:${PORT}/api`);
});

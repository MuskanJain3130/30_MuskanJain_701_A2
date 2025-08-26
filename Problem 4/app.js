const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const bcrypt = require('bcryptjs');
const path = require('path');
const { body, validationResult } = require('express-validator');
require('dotenv').config();

const Employee = require('./models/Employee');
const { sendWelcomeEmail, sendUpdateEmail } = require('./utils/emailService');

const app = express();

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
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

// Session Configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI,
        collectionName: 'sessions'
    }),
    cookie: {
        secure: false, // Set to true in production with HTTPS
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Authentication middleware
const requireAuth = (req, res, next) => {
    if (req.session && req.session.admin) {
        return next();
    } else {
        return res.redirect('/');
    }
};

// Routes

// Login page
app.get('/', (req, res) => {
    if (req.session && req.session.admin) {
        return res.redirect('/dashboard');
    }
    res.render('login', { error: null });
});

// Login POST
app.post('/login', [
    body('username').notEmpty().withMessage('Username is required'),
    body('password').notEmpty().withMessage('Password is required')
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.render('login', { error: 'Please fill in all fields' });
    }

    const { username, password } = req.body;

    if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
        req.session.admin = {
            username: username,
            loginTime: new Date()
        };
        res.redirect('/dashboard');
    } else {
        res.render('login', { error: 'Invalid username or password' });
    }
});

// Dashboard
app.get('/dashboard', requireAuth, async (req, res) => {
    try {
        const totalEmployees = await Employee.countDocuments();
        const activeEmployees = await Employee.countDocuments({ status: 'active' });
        const inactiveEmployees = await Employee.countDocuments({ status: 'inactive' });
        const terminatedEmployees = await Employee.countDocuments({ status: 'terminated' });

        // Department breakdown
        const departmentStats = await Employee.aggregate([
            { $match: { status: 'active' } },
            { $group: { _id: '$department', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);

        // Recent employees
        const recentEmployees = await Employee.find({ status: 'active' })
            .sort({ createdAt: -1 })
            .limit(5);

        res.render('dashboard', {
            admin: req.session.admin,
            stats: {
                total: totalEmployees,
                active: activeEmployees,
                inactive: inactiveEmployees,
                terminated: terminatedEmployees
            },
            departmentStats,
            recentEmployees
        });
    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).render('404');
    }
});

// Employee list
app.get('/employees', requireAuth, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';
        const department = req.query.department || '';
        const status = req.query.status || '';

        let query = {};
        
        if (search) {
            query.$or = [
                { firstName: { $regex: search, $options: 'i' } },
                { lastName: { $regex: search, $options: 'i' } },
                { empId: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }
        
        if (department) query.department = department;
        if (status) query.status = status;

        const employees = await Employee.find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await Employee.countDocuments(query);
        const totalPages = Math.ceil(total / limit);

        const departments = await Employee.distinct('department');

        res.render('employees/list', {
            admin: req.session.admin,
            employees,
            pagination: {
                currentPage: page,
                totalPages,
                totalItems: total,
                limit
            },
            filters: { search, department, status },
            departments,
            success: req.query.success,
            error: req.query.error
        });
    } catch (error) {
        console.error('Employee list error:', error);
        res.status(500).render('404');
    }
});

// Add employee form
app.get('/employees/add', requireAuth, (req, res) => {
    res.render('employees/add', {
        admin: req.session.admin,
        employee: {},
        errors: [],
        success: null
    });
});

// Add employee POST
app.post('/employees', requireAuth, [
    body('firstName').notEmpty().trim().withMessage('First name is required'),
    body('lastName').notEmpty().trim().withMessage('Last name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('phone').notEmpty().withMessage('Phone number is required'),
    body('dateOfBirth').isISO8601().withMessage('Valid date of birth is required'),
    body('department').notEmpty().withMessage('Department is required'),
    body('position').notEmpty().withMessage('Position is required'),
    body('joinDate').isISO8601().withMessage('Valid join date is required'),
    body('salary.base').isNumeric().withMessage('Valid base salary is required'),
    body('salary.allowances').optional().isNumeric().withMessage('Valid allowances amount'),
    body('salary.deductions').optional().isNumeric().withMessage('Valid deductions amount')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('employees/add', {
                admin: req.session.admin,
                employee: req.body,
                errors: errors.array(),
                success: null
            });
        }

        // Generate employee ID and password
        const empId = await Employee.generateEmpId();
        const tempPassword = Math.random().toString(36).slice(-8);
        const hashedPassword = await bcrypt.hash(tempPassword, 10);

        const employeeData = {
            empId,
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            phone: req.body.phone,
            dateOfBirth: new Date(req.body.dateOfBirth),
            department: req.body.department,
            position: req.body.position,
            joinDate: new Date(req.body.joinDate),
            salary: {
                base: parseFloat(req.body.salary.base),
                allowances: parseFloat(req.body.salary.allowances) || 0,
                deductions: parseFloat(req.body.salary.deductions) || 0
            },
            address: {
                street: req.body.address?.street || '',
                city: req.body.address?.city || '',
                state: req.body.address?.state || '',
                pincode: req.body.address?.pincode || ''
            },
            emergencyContact: {
                name: req.body.emergencyContact?.name || '',
                relationship: req.body.emergencyContact?.relationship || '',
                phone: req.body.emergencyContact?.phone || ''
            },
            password: hashedPassword
        };

        const employee = new Employee(employeeData);
        await employee.save();

        // Send welcome email
        try {
            await sendWelcomeEmail(employee, tempPassword);
        } catch (emailError) {
            console.error('Email sending failed:', emailError);
        }

        res.redirect(`/employees?success=Employee ${employee.empId} created successfully`);
    } catch (error) {
        console.error('Add employee error:', error);
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern)[0];
            const message = `${field === 'email' ? 'Email' : 'Employee ID'} already exists`;
            return res.render('employees/add', {
                admin: req.session.admin,
                employee: req.body,
                errors: [{ msg: message }],
                success: null
            });
        }
        res.status(500).render('404');
    }
});

// View employee
app.get('/employees/:id', requireAuth, async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).render('404');
        }

        res.render('employees/view', {
            admin: req.session.admin,
            employee
        });
    } catch (error) {
        console.error('View employee error:', error);
        res.status(500).render('404');
    }
});

// Edit employee form
app.get('/employees/:id/edit', requireAuth, async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).render('404');
        }

        res.render('employees/edit', {
            admin: req.session.admin,
            employee,
            errors: [],
            success: null
        });
    } catch (error) {
        console.error('Edit employee form error:', error);
        res.status(500).render('404');
    }
});

// Update employee
app.put('/employees/:id', requireAuth, [
    body('firstName').notEmpty().trim().withMessage('First name is required'),
    body('lastName').notEmpty().trim().withMessage('Last name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('phone').notEmpty().withMessage('Phone number is required'),
    body('dateOfBirth').isISO8601().withMessage('Valid date of birth is required'),
    body('department').notEmpty().withMessage('Department is required'),
    body('position').notEmpty().withMessage('Position is required'),
    body('salary.base').isNumeric().withMessage('Valid base salary is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const employee = await Employee.findById(req.params.id);
            return res.render('employees/edit', {
                admin: req.session.admin,
                employee: { ...employee.toObject(), ...req.body },
                errors: errors.array(),
                success: null
            });
        }

        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).render('404');
        }

        // Track updated fields
        const updatedFields = [];
        const fieldsToCheck = ['firstName', 'lastName', 'email', 'phone', 'department', 'position', 'status'];
        
        fieldsToCheck.forEach(field => {
            if (employee[field] !== req.body[field]) {
                updatedFields.push(field);
            }
        });

        // Update employee
        Object.assign(employee, {
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            phone: req.body.phone,
            dateOfBirth: new Date(req.body.dateOfBirth),
            department: req.body.department,
            position: req.body.position,
            salary: {
                base: parseFloat(req.body.salary.base),
                allowances: parseFloat(req.body.salary.allowances) || 0,
                deductions: parseFloat(req.body.salary.deductions) || 0
            },
            address: {
                street: req.body.address?.street || '',
                city: req.body.address?.city || '',
                state: req.body.address?.state || '',
                pincode: req.body.address?.pincode || ''
            },
            emergencyContact: {
                name: req.body.emergencyContact?.name || '',
                relationship: req.body.emergencyContact?.relationship || '',
                phone: req.body.emergencyContact?.phone || ''
            },
            status: req.body.status
        });

        await employee.save();

        // Send update email if fields were changed
        if (updatedFields.length > 0) {
            try {
                await sendUpdateEmail(employee, updatedFields);
            } catch (emailError) {
                console.error('Update email failed:', emailError);
            }
        }

        res.redirect(`/employees?success=Employee ${employee.empId} updated successfully`);
    } catch (error) {
        console.error('Update employee error:', error);
        res.status(500).render('404');
    }
});

// Delete employee
app.delete('/employees/:id', requireAuth, async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ success: false, message: 'Employee not found' });
        }

        await Employee.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: `Employee ${employee.empId} deleted successfully` });
    } catch (error) {
        console.error('Delete employee error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

// Salary calculator page
app.get('/salary-calculator', requireAuth, (req, res) => {
    res.render('salary-calculator', {
        admin: req.session.admin
    });
});

// Calculate salary API
app.post('/api/calculate-salary', requireAuth, (req, res) => {
    const { base, allowances, deductions } = req.body;
    
    const baseSalary = parseFloat(base) || 0;
    const totalAllowances = parseFloat(allowances) || 0;
    const totalDeductions = parseFloat(deductions) || 0;
    
    const grossSalary = baseSalary + totalAllowances;
    const netSalary = grossSalary - totalDeductions;
    
    res.json({
        success: true,
        calculation: {
            base: baseSalary,
            allowances: totalAllowances,
            gross: grossSalary,
            deductions: totalDeductions,
            net: netSalary
        }
    });
});

// Logout
app.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Logout error:', err);
        }
        res.redirect('/');
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).render('404');
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('404');
});

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => {
    console.log(`🚀 ERP Admin Panel running on http://localhost:${PORT}`);
    console.log(`👤 Admin Login: ${process.env.ADMIN_USERNAME} / ${process.env.ADMIN_PASSWORD}`);
    console.log(`📧 Email configured: ${process.env.EMAIL_USER ? 'Yes' : 'No'}`);
});

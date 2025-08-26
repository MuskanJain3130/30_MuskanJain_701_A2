const express = require('express');
const path = require('path');
const multer = require('multer');
const { body, validationResult } = require('express-validator');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        // Generate unique filename with timestamp
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

// File filter to allow only images
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'), false);
    }
};

const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    }
});

// Set view engine and static files
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Validation rules
const registrationValidation = [
    body('username')
        .isLength({ min: 3, max: 20 })
        .withMessage('Username must be between 3 and 20 characters')
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username can only contain letters, numbers, and underscores'),
    
    body('email')
        .isEmail()
        .withMessage('Please enter a valid email address')
        .normalizeEmail(),
    
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),
    
    body('confirmPassword')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Passwords do not match');
            }
            return true;
        }),
    
    body('gender')
        .isIn(['male', 'female', 'other'])
        .withMessage('Please select a valid gender'),
    
    body('hobbies')
        .isArray({ min: 1 })
        .withMessage('Please select at least one hobby')
];

// Routes

// Home route - display registration form
app.get('/', (req, res) => {
    res.render('register', { 
        errors: [], 
        formData: {},
        success: false 
    });
});

// Handle registration form submission
app.post('/register', 
    upload.fields([
        { name: 'profilePic', maxCount: 1 },
        { name: 'otherPics', maxCount: 5 }
    ]), 
    registrationValidation, 
    (req, res) => {
        const errors = validationResult(req);
        
        // Check for file upload errors
        if (req.fileValidationError) {
            errors.errors.push({ msg: req.fileValidationError, param: 'files' });
        }
        
        if (!errors.isEmpty()) {
            // If there are errors, render form with errors and previous values
            return res.render('register', {
                errors: errors.array(),
                formData: req.body,
                success: false
            });
        }
        
        // If validation passes, prepare data for display
        const userData = {
            username: req.body.username,
            email: req.body.email,
            gender: req.body.gender,
            hobbies: Array.isArray(req.body.hobbies) ? req.body.hobbies : [req.body.hobbies],
            profilePic: req.files.profilePic ? req.files.profilePic[0] : null,
            otherPics: req.files.otherPics || []
        };
        
        res.render('success', { userData });
    }
);

// File download route
app.get('/download/:filename', (req, res) => {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, 'uploads', filename);
    
    // Check if file exists
    if (fs.existsSync(filePath)) {
        res.download(filePath, (err) => {
            if (err) {
                console.error('Error downloading file:', err);
                res.status(500).send('Error downloading file');
            }
        });
    } else {
        res.status(404).send('File not found');
    }
});

// Error handling middleware
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.render('register', {
                errors: [{ msg: 'File size too large. Maximum size is 5MB.' }],
                formData: req.body,
                success: false
            });
        }
    }
    
    if (error.message === 'Only image files are allowed!') {
        return res.render('register', {
            errors: [{ msg: 'Only image files are allowed!' }],
            formData: req.body,
            success: false
        });
    }
    
    res.status(500).send('Something went wrong!');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const employeeSchema = new mongoose.Schema({
    empId: {
        type: String,
        unique: true,
        required: true
    },
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    phone: {
        type: String,
        required: true
    },
    dateOfBirth: {
        type: Date,
        required: true
    },
    department: {
        type: String,
        required: true,
        enum: ['IT', 'HR', 'Finance', 'Marketing', 'Operations', 'Sales']
    },
    position: {
        type: String,
        required: true
    },
    joinDate: {
        type: Date,
        required: true,
        default: Date.now
    },
    salary: {
        base: {
            type: Number,
            required: true,
            min: 0
        },
        allowances: {
            type: Number,
            default: 0,
            min: 0
        },
        deductions: {
            type: Number,
            default: 0,
            min: 0
        },
        netSalary: {
            type: Number,
            default: 0
        }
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
    password: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'terminated'],
        default: 'active'
    }
}, {
    timestamps: true
});

// Generate Employee ID
employeeSchema.statics.generateEmpId = async function() {
    const lastEmployee = await this.findOne().sort({ empId: -1 });
    if (!lastEmployee) {
        return 'EMP001';
    }
    
    const lastIdNum = parseInt(lastEmployee.empId.replace('EMP', ''));
    const newIdNum = lastIdNum + 1;
    return `EMP${newIdNum.toString().padStart(3, '0')}`;
};

// Calculate net salary before saving
employeeSchema.pre('save', function(next) {
    if (this.salary) {
        const base = this.salary.base || 0;
        const allowances = this.salary.allowances || 0;
        const deductions = this.salary.deductions || 0;
        this.salary.netSalary = base + allowances - deductions;
    }
    next();
});

// Method to calculate net salary
employeeSchema.methods.calculateNetSalary = function() {
    const base = this.salary.base || 0;
    const allowances = this.salary.allowances || 0;
    const deductions = this.salary.deductions || 0;
    return base + allowances - deductions;
};

// Method to compare password
employeeSchema.methods.comparePassword = async function(candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

// Virtual for full name
employeeSchema.virtual('fullName').get(function() {
    return `${this.firstName} ${this.lastName}`;
});

// Virtual for formatted join date
employeeSchema.virtual('formattedJoinDate').get(function() {
    return this.joinDate ? this.joinDate.toLocaleDateString() : '';
});

// Virtual for formatted date of birth
employeeSchema.virtual('formattedDateOfBirth').get(function() {
    return this.dateOfBirth ? this.dateOfBirth.toLocaleDateString() : '';
});

// Ensure virtual fields are serialized
employeeSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Employee', employeeSchema);

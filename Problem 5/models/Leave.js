const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
    employeeId: {
        type: String,
        required: true,
        ref: 'Employee'
    },
    employeeName: {
        type: String,
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    reason: {
        type: String,
        required: true,
        trim: true
    },
    leaveType: {
        type: String,
        enum: ['sick', 'casual', 'annual', 'maternity', 'emergency'],
        default: 'casual'
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    appliedDate: {
        type: Date,
        default: Date.now
    },
    approvedBy: {
        type: String,
        default: null
    },
    approvedDate: {
        type: Date,
        default: null
    },
    comments: {
        type: String,
        default: ''
    },
    totalDays: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

// Calculate total days before saving
leaveSchema.pre('save', function(next) {
    if (this.startDate && this.endDate) {
        const timeDiff = this.endDate.getTime() - this.startDate.getTime();
        this.totalDays = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
    }
    next();
});

// Virtual for formatted dates
leaveSchema.virtual('formattedStartDate').get(function() {
    return this.startDate ? this.startDate.toLocaleDateString() : '';
});

leaveSchema.virtual('formattedEndDate').get(function() {
    return this.endDate ? this.endDate.toLocaleDateString() : '';
});

leaveSchema.virtual('formattedAppliedDate').get(function() {
    return this.appliedDate ? this.appliedDate.toLocaleDateString() : '';
});

// Ensure virtual fields are serialized
leaveSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Leave', leaveSchema);

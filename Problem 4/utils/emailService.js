const nodemailer = require('nodemailer');
require('dotenv').config();

// Create transporter
const createTransporter = () => {
    return nodemailer.createTransporter({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        secure: false, // true for 465, false for other ports
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

// Send welcome email to new employee
const sendWelcomeEmail = async (employee, tempPassword) => {
    try {
        const transporter = createTransporter();
        
        const mailOptions = {
            from: `"ERP System" <${process.env.EMAIL_USER}>`,
            to: employee.email,
            subject: 'Welcome to the Company - Your Account Details',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center;">
                        <h1 style="margin: 0; font-size: 28px;">Welcome to Our Company!</h1>
                        <p style="margin: 10px 0 0 0; font-size: 16px;">Your employee account has been created</p>
                    </div>
                    
                    <div style="padding: 30px; background: #f8f9fa;">
                        <h2 style="color: #333; margin-bottom: 20px;">Hello ${employee.firstName} ${employee.lastName},</h2>
                        
                        <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
                            We're excited to welcome you to our team! Your employee account has been successfully created in our ERP system.
                        </p>
                        
                        <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #2563eb; margin: 20px 0;">
                            <h3 style="color: #2563eb; margin-top: 0;">Your Account Details:</h3>
                            <table style="width: 100%; border-collapse: collapse;">
                                <tr>
                                    <td style="padding: 8px 0; font-weight: bold; color: #333;">Employee ID:</td>
                                    <td style="padding: 8px 0; color: #666;">${employee.empId}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; font-weight: bold; color: #333;">Email:</td>
                                    <td style="padding: 8px 0; color: #666;">${employee.email}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; font-weight: bold; color: #333;">Department:</td>
                                    <td style="padding: 8px 0; color: #666;">${employee.department}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; font-weight: bold; color: #333;">Position:</td>
                                    <td style="padding: 8px 0; color: #666;">${employee.position}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; font-weight: bold; color: #333;">Join Date:</td>
                                    <td style="padding: 8px 0; color: #666;">${employee.joinDate.toLocaleDateString()}</td>
                                </tr>
                            </table>
                        </div>
                        
                        <div style="background: #fff3cd; padding: 20px; border-radius: 8px; border-left: 4px solid #ffc107; margin: 20px 0;">
                            <h3 style="color: #856404; margin-top: 0;">Login Credentials:</h3>
                            <p style="color: #856404; margin: 10px 0;"><strong>Temporary Password:</strong> <code style="background: #f8f9fa; padding: 4px 8px; border-radius: 4px;">${tempPassword}</code></p>
                            <p style="color: #856404; margin: 10px 0; font-size: 14px;">
                                <strong>Important:</strong> Please change your password after your first login for security purposes.
                            </p>
                        </div>
                        
                        <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
                            <h3 style="color: #333; margin-top: 0;">Next Steps:</h3>
                            <ol style="color: #666; line-height: 1.6;">
                                <li>Contact your supervisor or HR for system access instructions</li>
                                <li>Complete any pending onboarding documentation</li>
                                <li>Attend your scheduled orientation session</li>
                                <li>Change your temporary password on first login</li>
                            </ol>
                        </div>
                        
                        <p style="color: #666; line-height: 1.6; margin: 20px 0;">
                            If you have any questions or need assistance, please don't hesitate to contact the HR department or your supervisor.
                        </p>
                        
                        <p style="color: #666; line-height: 1.6;">
                            Welcome aboard!<br>
                            <strong>The HR Team</strong>
                        </p>
                    </div>
                    
                    <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 14px;">
                        <p style="margin: 0;">This is an automated email from the ERP System. Please do not reply to this email.</p>
                    </div>
                </div>
            `
        };
        
        const info = await transporter.sendMail(mailOptions);
        console.log('Welcome email sent:', info.messageId);
        return { success: true, messageId: info.messageId };
        
    } catch (error) {
        console.error('Error sending welcome email:', error);
        return { success: false, error: error.message };
    }
};

// Send update notification email
const sendUpdateEmail = async (employee, updatedFields) => {
    try {
        const transporter = createTransporter();
        
        const fieldsList = updatedFields.map(field => `<li>${field}</li>`).join('');
        
        const mailOptions = {
            from: `"ERP System" <${process.env.EMAIL_USER}>`,
            to: employee.email,
            subject: 'Employee Information Updated',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #17a2b8 0%, #138496 100%); color: white; padding: 30px; text-align: center;">
                        <h1 style="margin: 0; font-size: 28px;">Information Updated</h1>
                        <p style="margin: 10px 0 0 0; font-size: 16px;">Your employee information has been modified</p>
                    </div>
                    
                    <div style="padding: 30px; background: #f8f9fa;">
                        <h2 style="color: #333; margin-bottom: 20px;">Hello ${employee.firstName} ${employee.lastName},</h2>
                        
                        <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
                            This is to inform you that your employee information has been updated in our system.
                        </p>
                        
                        <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #17a2b8; margin: 20px 0;">
                            <h3 style="color: #17a2b8; margin-top: 0;">Updated Fields:</h3>
                            <ul style="color: #666; line-height: 1.6;">
                                ${fieldsList}
                            </ul>
                        </div>
                        
                        <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
                            <h3 style="color: #333; margin-top: 0;">Current Information:</h3>
                            <table style="width: 100%; border-collapse: collapse;">
                                <tr>
                                    <td style="padding: 8px 0; font-weight: bold; color: #333;">Employee ID:</td>
                                    <td style="padding: 8px 0; color: #666;">${employee.empId}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; font-weight: bold; color: #333;">Name:</td>
                                    <td style="padding: 8px 0; color: #666;">${employee.firstName} ${employee.lastName}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; font-weight: bold; color: #333;">Department:</td>
                                    <td style="padding: 8px 0; color: #666;">${employee.department}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; font-weight: bold; color: #333;">Position:</td>
                                    <td style="padding: 8px 0; color: #666;">${employee.position}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; font-weight: bold; color: #333;">Status:</td>
                                    <td style="padding: 8px 0; color: #666;">${employee.status}</td>
                                </tr>
                            </table>
                        </div>
                        
                        <p style="color: #666; line-height: 1.6; margin: 20px 0;">
                            If you have any questions about these changes or believe there's an error, please contact the HR department immediately.
                        </p>
                        
                        <p style="color: #666; line-height: 1.6;">
                            Best regards,<br>
                            <strong>The HR Team</strong>
                        </p>
                    </div>
                    
                    <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 14px;">
                        <p style="margin: 0;">This is an automated email from the ERP System. Please do not reply to this email.</p>
                    </div>
                </div>
            `
        };
        
        const info = await transporter.sendMail(mailOptions);
        console.log('Update email sent:', info.messageId);
        return { success: true, messageId: info.messageId };
        
    } catch (error) {
        console.error('Error sending update email:', error);
        return { success: false, error: error.message };
    }
};

module.exports = {
    sendWelcomeEmail,
    sendUpdateEmail
};

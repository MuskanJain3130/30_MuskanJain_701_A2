# User Registration Form with Express.js

A complete user registration form built with Express.js, EJS templating, and express-validator for form validation. Features file upload capabilities and comprehensive error handling.

## Features

- **Complete Registration Form** with all required fields:
  - Username (text input with validation)
  - Email (email input with validation)
  - Password & Confirm Password (password inputs with strength validation)
  - Gender (radio buttons: Male, Female, Other)
  - Hobbies (checkboxes: Reading, Writing, Sports, Music, Dancing, Cooking, Traveling, Photography)
  - Profile Picture (single file upload)
  - Other Pictures (multiple file upload)

- **Form Validation**:
  - Username: 3-20 characters, alphanumeric and underscores only
  - Email: Valid email format
  - Password: Minimum 6 characters with uppercase, lowercase, and number
  - Confirm Password: Must match password
  - Gender: Required selection
  - Hobbies: At least one hobby must be selected
  - Profile Picture: Required image file (max 5MB)
  - Other Pictures: Optional multiple image files (max 5 files, 5MB each)

- **File Upload Features**:
  - Image validation (only image files allowed)
  - File size limits (5MB per file)
  - Unique filename generation to prevent conflicts
  - Secure file storage in uploads directory

- **Error Handling**:
  - Displays validation errors while preserving form data
  - File upload error handling
  - User-friendly error messages

- **Success Page**:
  - Displays all submitted data in a well-formatted table
  - Shows uploaded images with preview
  - Download links for all uploaded files
  - Bulk download functionality

- **File Download**:
  - Individual file download routes
  - Secure file serving
  - Error handling for missing files

## Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd "30_MuskanJain_701_A2"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## Project Structure

```
30_MuskanJain_701_A2/
├── app.js                 # Main Express server file
├── package.json           # Dependencies and scripts
├── README.md             # Project documentation
├── public/               # Static files
│   └── css/
│       └── style.css     # Styling for the application
├── views/                # EJS templates
│   ├── register.ejs      # Registration form template
│   └── success.ejs       # Success page template
└── uploads/              # Directory for uploaded files (created automatically)
```

## Dependencies

- **express**: Web framework for Node.js
- **ejs**: Templating engine for rendering HTML
- **express-validator**: Middleware for form validation
- **multer**: Middleware for handling file uploads
- **path**: Node.js path utilities

## How It Works

### 1. Form Validation (express-validator)
The application uses express-validator to validate form inputs:
- **Username**: Length and character validation
- **Email**: Email format validation with normalization
- **Password**: Strength validation (uppercase, lowercase, number)
- **Confirm Password**: Custom validation to match password
- **Gender**: Enum validation for allowed values
- **Hobbies**: Array validation to ensure at least one selection

### 2. File Upload (multer)
Multer handles file uploads with:
- **Storage Configuration**: Files saved to `uploads/` directory with unique names
- **File Filtering**: Only image files allowed (MIME type validation)
- **Size Limits**: 5MB maximum per file
- **Multiple Upload Support**: Single profile pic + multiple other pics

### 3. Error Handling
- Validation errors are collected and displayed on the form
- Form data is preserved when errors occur
- File upload errors are handled gracefully
- User-friendly error messages for all scenarios

### 4. Success Display
- All form data displayed in a formatted table
- Image previews with download links
- Responsive design for mobile devices
- Bulk download functionality

### 5. File Download
- Secure file serving through Express routes
- File existence validation
- Proper error handling for missing files
- Direct download functionality

## Usage

1. Fill out the registration form with all required fields
2. Upload a profile picture (required)
3. Optionally upload additional pictures
4. Submit the form
5. View your data on the success page
6. Download individual files or all files at once

## Validation Rules

- **Username**: 3-20 characters, letters, numbers, underscores only
- **Email**: Valid email format
- **Password**: Minimum 6 characters with at least one uppercase, lowercase, and number
- **Gender**: Must select one option
- **Hobbies**: Must select at least one hobby
- **Profile Picture**: Required, image files only, max 5MB
- **Other Pictures**: Optional, max 5 files, image files only, max 5MB each

## Error Scenarios Handled

- Invalid form data with field-specific error messages
- File upload errors (wrong type, too large, etc.)
- Missing required fields
- Password mismatch
- Server errors during file operations

## Technologies Used

- **Backend**: Node.js, Express.js
- **Templating**: EJS
- **Validation**: express-validator
- **File Upload**: multer
- **Frontend**: HTML5, CSS3, JavaScript
- **Styling**: Custom CSS with responsive design

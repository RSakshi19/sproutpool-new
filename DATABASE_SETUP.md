# SproutPool - Database Setup Guide

## Database Configuration

The application is now configured to use MongoDB. Follow these steps to set up MongoDB locally:

### Step 1: Install MongoDB Community Server

1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Run the installer and follow the setup instructions
3. MongoDB will be installed and run as a service by default

### Step 2: Verify MongoDB Installation

Open PowerShell and run:
```powershell
mongosh
```

You should see a MongoDB shell prompt. Type `exit` to close it.

### Step 3: Create the Database

The application will automatically create the `sproutpool-db` database when you first register a student.

### Step 4: Configure Environment Variables

The `.env.local` file is already configured with:
```
MONGODB_URI=mongodb://localhost:27017/sproutpool-db
NODE_ENV=development
```

## Features Implemented

### 1. **User Registration**
- Students can register with:
  - Full Name
  - Email (unique)
  - Password (hashed with bcryptjs)
  - Mobile Number (10 digits)
  - Work Status (Fresher or Experienced)
- Validation on both frontend and backend
- Error messages for validation failures

### 2. **User Login**
- Students can login with email and password
- Password is compared with the hashed stored password
- Session stored via HTTP-only cookie
- Automatic redirect to home on successful login
- Display success message after registration

### 3. **Database Storage**
- Student data stored in MongoDB
- Passwords are hashed for security
- Timestamps for account creation/updates
- Email uniqueness enforced

## API Endpoints

### Register Endpoint
**POST** `/api/auth/register`

Request Body:
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "securepassword",
  "mobileNumber": "1234567890",
  "workStatus": "Fresher"
}
```

Response:
```json
{
  "message": "Student registered successfully",
  "student": {
    "_id": "...",
    "fullName": "John Doe",
    "email": "john@example.com",
    "mobileNumber": "1234567890",
    "workStatus": "Fresher",
    "createdAt": "..."
  }
}
```

### Login Endpoint
**POST** `/api/auth/login`

Request Body:
```json
{
  "email": "john@example.com",
  "password": "securepassword"
}
```

Response:
```json
{
  "message": "Login successful",
  "student": {
    "_id": "...",
    "fullName": "John Doe",
    "email": "john@example.com",
    "mobileNumber": "1234567890",
    "workStatus": "Fresher",
    "createdAt": "..."
  }
}
```

## Testing the Application

1. Go to http://localhost:3002/register
2. Fill in the registration form with a unique email
3. Click "Register Now"
4. You'll be redirected to login page with a success message
5. Enter your email and password
6. Click "Login" - you should be logged in

## Validation Rules

### Full Name
- Required field

### Email
- Required field
- Must be valid email format
- Must be unique (no duplicates)

### Password
- Required field
- Minimum 6 characters

### Mobile Number
- Required field
- Must be exactly 10 digits

### Work Status
- Must select either "Fresher" or "Experienced"

## Security Features

1. **Password Hashing**: Passwords are hashed using bcryptjs (10 salt rounds)
2. **HTTP-Only Cookies**: Session stored in secure HTTP-only cookies
3. **Unique Emails**: Database enforces unique email addresses
4. **Input Validation**: Both frontend and backend validation
5. **Error Handling**: Proper error messages without exposing sensitive info

## Files Created/Modified

### New Files:
- `src/lib/mongodb.ts` - Database connection
- `src/models/Student.ts` - Student database model
- `src/app/api/auth/register/route.ts` - Registration API
- `src/app/api/auth/login/route.ts` - Login API
- `.env.local` - Environment configuration

### Modified Files:
- `src/app/register/page.tsx` - Added form functionality
- `src/app/login/page.tsx` - Added form functionality
- `package.json` - Added dependencies (mongoose, bcryptjs, jsonwebtoken)

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running as a service
- Check if port 27017 is not blocked
- Try restarting MongoDB service

### Registration Fails with Email Exists Error
- Use a different email address
- Clear browser cache if needed

### Login Not Working
- Ensure you used correct email and password
- Check if MongoDB is running

## Next Steps

You can further enhance the application by:
1. Adding JWT tokens for better session management
2. Adding profile update functionality
3. Adding email verification
4. Adding "Forgot Password" functionality
5. Adding logout functionality
6. Creating middleware for protected routes

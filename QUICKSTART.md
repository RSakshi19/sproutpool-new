# SproutPool - Authentication & Database Setup

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (already installed)
- MongoDB Community Server

### Step 1: Install MongoDB

1. **Download MongoDB Community Server**
   - Visit: https://www.mongodb.com/try/download/community
   - Select your operating system (Windows)
   - Download the installer

2. **Install MongoDB**
   - Run the installer
   - Choose "Run service as Network Service user" (recommended)
   - Complete the installation
   - MongoDB will start automatically as a service

3. **Verify Installation**
   - Open PowerShell
   - Run: `mongosh`
   - You should see a MongoDB shell prompt
   - Type `exit` to close

### Step 2: Verify Database Connection

In the project folder, run:
```powershell
npm run check-db
```

This will verify that MongoDB is running and ready.

### Step 3: Run the Application

1. The development server should already be running on http://localhost:3002
2. If not, run:
   ```powershell
   npm run dev
   ```

## 📋 Testing the Authentication System

### Register a New Student

1. Go to: http://localhost:3002/register
2. Fill in the form:
   - **Full Name**: Enter your name
   - **Email**: Use a unique email (e.g., student1@example.com)
   - **Password**: Create a password (minimum 6 characters)
   - **Mobile Number**: Enter a 10-digit number
   - **Work Status**: Select "Fresher" or "Experienced"
3. Click "Register Now"
4. You'll be redirected to login with a success message

### Login with Registered Credentials

1. You'll be on the login page automatically after registration
2. Enter the email and password you just registered
3. Click "Login"
4. You should be logged in and redirected to home

### Test Multiple Registrations

Try registering different students with different email addresses:
- student1@test.com
- student2@test.com
- student3@test.com

### Test Error Handling

Try these scenarios to see error messages:

1. **Register with duplicate email**
   - Register with the same email twice
   - Should see: "Email already registered"

2. **Login with wrong password**
   - Register a user
   - Try logging in with wrong password
   - Should see: "Invalid credentials"

3. **Login with non-existent email**
   - Try logging in with an email that doesn't exist
   - Should see: "Invalid credentials"

4. **Invalid phone number**
   - Try registering with less than 10 digits
   - Should see validation error

## 🗄️ Database Information

### Connection Details
- **URL**: mongodb://localhost:27017
- **Database Name**: sproutpool-db
- **Collections**: 
  - `students` - Stores all registered student data

### Viewing Data in MongoDB

To view the registered students in MongoDB:

1. Open PowerShell
2. Run:
   ```powershell
   mongosh
   ```
3. Run these commands:
   ```javascript
   use sproutpool-db
   db.students.find()
   ```
4. You'll see all registered students (passwords are hashed)

## 📁 Project Structure

```
sproutpool/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── auth/
│   │   │       ├── register/
│   │   │       │   └── route.ts       # Registration API
│   │   │       └── login/
│   │   │           └── route.ts       # Login API
│   │   ├── login/
│   │   │   └── page.tsx               # Login page (updated)
│   │   └── register/
│   │       └── page.tsx               # Register page (updated)
│   ├── lib/
│   │   └── mongodb.ts                 # Database connection
│   └── models/
│       └── Student.ts                 # Student data model
├── .env.local                          # Environment configuration
├── DATABASE_SETUP.md                   # Detailed setup guide
└── check-mongodb.js                    # Connection verification script
```

## 🔐 Security Features

1. **Password Hashing**: All passwords are hashed using bcryptjs
2. **Unique Emails**: Database enforces unique email addresses
3. **Input Validation**: Both client and server-side validation
4. **HTTP-Only Cookies**: Session stored securely
5. **Error Messages**: Proper error handling without exposing sensitive info

## 🛠️ Troubleshooting

### MongoDB Won't Connect
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
- Ensure MongoDB service is running
- Windows: Services → MongoDB Server
- Restart MongoDB service

### Port Already in Use
```
Port 27017 is already in use
```
**Solution:**
- Change MONGODB_URI in `.env.local`
- Or stop the process using port 27017

### Email Already Registered Error
**Solution:**
- Use a different email address
- Each email can only be registered once

### Login Not Working
**Possible causes:**
- Wrong email or password
- MongoDB not running
- Check browser console for errors (F12)

## 📚 API Documentation

### POST /api/auth/register

**Request:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "mobileNumber": "9876543210",
  "workStatus": "Fresher"
}
```

**Success Response (201):**
```json
{
  "message": "Student registered successfully",
  "student": {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "mobileNumber": "9876543210",
    "workStatus": "Fresher",
    "createdAt": "2026-01-14T10:00:00.000Z"
  }
}
```

**Error Response (400/500):**
```json
{
  "error": "Email already registered"
}
```

### POST /api/auth/login

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "message": "Login successful",
  "student": {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "mobileNumber": "9876543210",
    "workStatus": "Fresher",
    "createdAt": "2026-01-14T10:00:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "error": "Invalid credentials"
}
```

## ✅ Validation Rules

| Field | Rule | Example |
|-------|------|---------|
| Full Name | Required, text | "John Doe" |
| Email | Required, valid format, unique | "john@example.com" |
| Password | Required, minimum 6 characters | "password123" |
| Mobile Number | Required, exactly 10 digits | "9876543210" |
| Work Status | Required, Fresher or Experienced | "Fresher" |

## 🎯 Next Steps

To extend functionality:

1. **Add Profile Page**
   - View student information
   - Edit profile

2. **Add Logout**
   - Clear session cookie
   - Redirect to home

3. **Add Password Reset**
   - Email verification
   - New password set

4. **Add Job Applications**
   - Track student applications
   - Link to student profile

5. **Add Authentication Middleware**
   - Protect routes
   - Redirect unauthenticated users

## 📞 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Verify MongoDB is running
3. Check browser console for errors (F12)
4. Review API response in Network tab

---

**Setup Date**: January 14, 2026
**Version**: 1.0
**Status**: Ready for testing ✓

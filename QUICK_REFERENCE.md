# 🚀 Quick Reference Guide

## Installation & Setup (One Time)

```bash
# 1. Download MongoDB from:
# https://www.mongodb.com/try/download/community

# 2. Install MongoDB (run installer)

# 3. Start MongoDB service

# 4. Verify connection
npm run check-db

# 5. Ensure dev server is running
npm run dev
```

## Testing Registration & Login

### Register New Student
1. Go to: **http://localhost:3002/register**
2. Fill form:
   - Full Name: `John Doe`
   - Email: `john@example.com` (must be unique)
   - Password: `password123` (min 6 chars)
   - Mobile: `9876543210` (exactly 10 digits)
   - Status: Select **Fresher** or **Experienced**
3. Click **Register Now**
4. See success message → redirected to login

### Login with Credentials
1. Go to: **http://localhost:3002/login**
2. Enter registered email and password
3. Click **Login**
4. Redirected to home (logged in)

## Common Commands

```bash
# Check MongoDB connection
npm run check-db

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm lint
```

## MongoDB Queries (Using mongosh)

```bash
# Start MongoDB shell
mongosh

# View all students
use sproutpool-db
db.students.find()

# Find specific student
db.students.findOne({ email: "john@example.com" })

# Count total students
db.students.countDocuments()

# Delete a student (if needed)
db.students.deleteOne({ email: "john@example.com" })
```

## API Endpoints

### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "mobileNumber": "9876543210",
  "workStatus": "Fresher"
}
```

### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

## Error Messages & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| `MongoDB connection failed` | MongoDB not running | Start MongoDB service |
| `Email already registered` | Email exists in DB | Use different email |
| `Invalid credentials` | Wrong email/password | Check credentials |
| `Please provide all required fields` | Missing form field | Fill all fields |
| `Port 3000 is in use` | Port busy | Use available port |

## Project URLs

| Page | URL |
|------|-----|
| Home | http://localhost:3002 |
| Register | http://localhost:3002/register |
| Login | http://localhost:3002/login |
| Search | http://localhost:3002/search |

## File Locations

| File | Purpose |
|------|---------|
| `.env.local` | Database configuration |
| `src/models/Student.ts` | Student schema |
| `src/app/api/auth/register/route.ts` | Registration API |
| `src/app/api/auth/login/route.ts` | Login API |
| `src/app/register/page.tsx` | Register page |
| `src/app/login/page.tsx` | Login page |

## Database Info

- **Type**: MongoDB
- **Database**: `sproutpool-db`
- **Collection**: `students`
- **Connection**: `mongodb://localhost:27017/sproutpool-db`
- **Storage**: Local machine

## Features

✅ Student registration  
✅ Student login  
✅ Password hashing  
✅ Email validation  
✅ Session management  
✅ Form validation  
✅ Error handling  
✅ Data persistence  

## Test Scenarios

### Scenario 1: New Registration
1. Register → Login → Success ✅

### Scenario 2: Duplicate Email
1. Register with email
2. Try register same email again
3. See error "Email already registered" ✅

### Scenario 3: Wrong Password
1. Register user
2. Login with wrong password
3. See error "Invalid credentials" ✅

### Scenario 4: Invalid Data
1. Try register with invalid phone (< 10 digits)
2. Try register without selecting work status
3. See validation errors ✅

## Performance Tips

- Keep MongoDB running in background
- Use dev server for development
- Check MongoDB connection: `npm run check-db`
- Monitor browser console for errors (F12)

## Need Help?

📖 Read:
- `QUICKSTART.md` - Full quick start guide
- `DATABASE_SETUP.md` - Database setup details
- `IMPLEMENTATION_SUMMARY.md` - What was implemented

---

**Last Updated**: January 14, 2026  
**Quick Reference v1.0**

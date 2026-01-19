# 🎨 SproutPool - Visual Setup Guide

## 🎯 Your Journey in 5 Steps

```
STEP 1: Install MongoDB
        ↓
        📥 Download from mongodb.com
        ⚙️ Run installer
        ✅ Service starts automatically

STEP 2: Verify Connection
        ↓
        💻 Run: npm run check-db
        ✅ See "MongoDB is ready!"

STEP 3: Register a Student
        ↓
        🌐 http://localhost:3002/register
        📝 Fill all fields
        ✅ See success message

STEP 4: Login with Credentials
        ↓
        🌐 http://localhost:3002/login
        🔐 Enter email & password
        ✅ See success & redirect home

STEP 5: Verify in Database
        ↓
        💾 mongosh
        🔍 Check data saved
        ✅ See student record
```

---

## 📱 User Interface Flow

### Registration Page
```
┌─────────────────────────────────┐
│      Create Account             │
│  ─────────────────────────────  │
│                                 │
│  📝 Full Name                   │
│  ├─ Input field                │
│                                 │
│  📧 Email ID                    │
│  ├─ Input field                │
│  └─ Must be unique              │
│                                 │
│  🔐 Password                    │
│  ├─ Input field                │
│  └─ Min 6 characters            │
│                                 │
│  📱 Mobile Number               │
│  ├─ Input field                │
│  └─ Exactly 10 digits           │
│                                 │
│  💼 Work Status                 │
│  ├─ [ ] Fresher                │
│  └─ [ ] Experienced             │
│                                 │
│  [Register Now Button]          │
│                                 │
│  Have account? [Login]          │
└─────────────────────────────────┘
```

### Login Page
```
┌──────────────────────────────┐
│         Login                │
│  ──────────────────────────  │
│                              │
│  📧 Email ID / Username      │
│  ├─ Input field             │
│                              │
│  🔐 Password                │
│  ├─ Input field             │
│  └─ [Forgot Password?]      │
│                              │
│  [Login Button]             │
│                              │
│  ─── Or ───                 │
│                              │
│  [Sign in with Google]      │
│                              │
│  No account? [Register]     │
└──────────────────────────────┘
```

---

## 🔄 Authentication Flow (Visual)

```
USER
  │
  ├─────────────────┬──────────────────┐
  │                 │                  │
  ▼                 ▼                  ▼
HOME            REGISTER             LOGIN
  │                 │                  │
  │                 │ Fill Form       │ Enter Credentials
  │                 │     │           │     │
  │                 │     ▼           │     ▼
  │                 │  Validate       │  Validate
  │                 │     │           │     │
  │                 │     ▼           │     ▼
  │                 │  API Call       │  API Call
  │                 │  /register      │  /login
  │                 │     │           │     │
  │                 │     ▼           │     ▼
  │            ┌────┴───┬─────┐      ┌─────┴──┐
  │            │        │     │      │        │
  │         Error    Success  │   Error  Success
  │            │        │     │      │        │
  │            │        ▼     │      │        ▼
  │            │    Redirect  │      │    Set Cookie
  │            │    to Login  │      │        │
  │            │        │     │      │        ▼
  │            │        ▼     │      │    Redirect
  │            │      LOGIN   │      │    to HOME
  │            │              │      │
  └────────────┴──────────────┴──────┘
```

---

## 📊 Technology Stack (Visual)

```
┌──────────────────────────────────────────────────┐
│           Frontend Layer                         │
├──────────────────────────────────────────────────┤
│  React 19.2.3  |  TypeScript 5  |  Tailwind CSS │
└──────────┬─────────────────────────────┬────────┘
           │                             │
           ▼                             ▼
      ┌────────────┐           ┌─────────────────┐
      │  Register  │           │    Login        │
      │   Page     │           │    Page         │
      └────────────┘           └─────────────────┘
           │                             │
           └─────────────┬───────────────┘
                         │ HTTP/REST
                         ▼
┌──────────────────────────────────────────────────┐
│           Backend/API Layer                      │
├──────────────────────────────────────────────────┤
│  Next.js 16.1.1  |  Node.js  |  Express Routes │
└──────────┬─────────────────────────────┬────────┘
           │                             │
      /api/auth/register          /api/auth/login
           │                             │
           └─────────────┬───────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────┐
│           Data Layer                            │
├──────────────────────────────────────────────────┤
│  MongoDB  |  Mongoose ODM  |  Connection Pool  │
└──────────┬─────────────────────────────┬────────┘
           │                             │
           ▼                             ▼
       ┌─────────────────────────────┐
       │  sproutpool-db              │
       │  ├─ students collection      │
       │  │  ├─ _id                  │
       │  │  ├─ fullName             │
       │  │  ├─ email (unique)       │
       │  │  ├─ password (hashed)    │
       │  │  ├─ mobileNumber         │
       │  │  ├─ workStatus           │
       │  │  ├─ createdAt            │
       │  │  └─ updatedAt            │
       └─────────────────────────────┘
```

---

## 🔐 Security Layer

```
┌─────────────────────────────────────────────────┐
│         Security Implementation                 │
├─────────────────────────────────────────────────┤
│                                                  │
│  Input Layer                                    │
│  ├─ Client-side validation (React)            │
│  ├─ HTML5 form validation                     │
│  └─ User feedback on errors                   │
│                                                  │
│  Network Layer                                  │
│  ├─ HTTPS (ready for production)              │
│  └─ HTTP-only cookies                         │
│                                                  │
│  API Layer                                      │
│  ├─ Server-side validation                    │
│  ├─ Email format check                        │
│  ├─ Phone number check                        │
│  └─ Password strength check                   │
│                                                  │
│  Crypto Layer                                   │
│  ├─ bcryptjs password hashing                 │
│  ├─ 10 salt rounds                            │
│  └─ Secure random generation                  │
│                                                  │
│  Database Layer                                 │
│  ├─ Unique email index                        │
│  ├─ Data encryption ready                     │
│  └─ Access control ready                      │
│                                                  │
│  Session Layer                                  │
│  ├─ HTTP-only cookies                         │
│  ├─ Secure flag (production)                  │
│  ├─ SameSite protection                       │
│  └─ Expiration (7 days)                       │
│                                                  │
└─────────────────────────────────────────────────┘
```

---

## 📈 Data Flow Diagram

### Registration
```
User Input
   ↓
┌──────────────────────────┐
│ Frontend Validation      │
│ ✓ Required fields       │
│ ✓ Email format          │
│ ✓ Phone length          │
└──────┬───────────────────┘
       │ Valid?
       ├─ No → Show Error
       │
       └─ Yes
           ↓
       ┌──────────────────────────┐
       │ Send to API              │
       │ POST /api/auth/register  │
       └──────┬───────────────────┘
              │
       ┌──────▼──────────────────┐
       │ Backend Validation      │
       │ ✓ All fields           │
       │ ✓ Email unique         │
       └──────┬─────────────────┘
              │ Valid?
              ├─ No → Error Response
              │
              └─ Yes
                  ↓
          ┌───────────────────────┐
          │ Hash Password         │
          │ (bcryptjs 10 rounds)  │
          └───────┬───────────────┘
                  │
          ┌───────▼──────────────┐
          │ Save to MongoDB      │
          │ sproutpool-db/       │
          │ students collection  │
          └───────┬──────────────┘
                  │
          ┌───────▼──────────────┐
          │ Success Response     │
          │ Send student data    │
          │ (no password)        │
          └───────┬──────────────┘
                  │
          Frontend Redirect
          to Login Page
```

### Login
```
User Input (Email + Password)
   ↓
┌──────────────────────────┐
│ Frontend Validation      │
│ ✓ Email not empty       │
│ ✓ Password not empty    │
└──────┬───────────────────┘
       │ Valid?
       ├─ No → Show Error
       │
       └─ Yes
           ↓
       ┌──────────────────────────┐
       │ Send to API              │
       │ POST /api/auth/login     │
       └──────┬───────────────────┘
              │
       ┌──────▼────────────────────────┐
       │ Backend Process              │
       │ 1. Find student by email     │
       │ 2. Get hashed password       │
       │ 3. Compare with user input   │
       └──────┬─────────────────────┘
              │
       ┌──────▼────────────────────┐
       │ Match?                    │
       ├─ No → Error "Invalid"     │
       │                           │
       └─ Yes                      │
           ↓                       │
       ┌───────────────────────┐   │
       │ Set Session Cookie    │   │
       │ (HTTP-only, 7 days)   │   │
       └───────┬───────────────┘   │
               │                    │
       ┌───────▼────────────────┐   │
       │ Success Response       │   │
       │ Send student data      │   │
       │ (no password)          │   │
       └───────┬────────────────┘   │
               │                     │
       Frontend Redirect
       to Home Page
```

---

## ✅ Testing Paths (Visual)

```
┌─────────────────────────────────────────────────┐
│           Test Scenario Matrix                  │
├─────────────────────────────────────────────────┤
│                                                  │
│  Valid Data Path                               │
│  ┌──────────────────────────────────────────┐ │
│  │ Input valid data → Submit → Success ✅  │ │
│  │ Expected: Registered & can login        │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  Duplicate Email Path                         │
│  ┌──────────────────────────────────────────┐ │
│  │ Use same email → Submit → Error ❌       │ │
│  │ Expected: "Email already registered"    │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  Invalid Data Path                            │
│  ┌──────────────────────────────────────────┐ │
│  │ Bad phone/email → Submit → Error ❌     │ │
│  │ Expected: Validation error shown        │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  Wrong Password Path                          │
│  ┌──────────────────────────────────────────┐ │
│  │ Wrong password → Login → Error ❌        │ │
│  │ Expected: "Invalid credentials"         │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  Successful Login Path                        │
│  ┌──────────────────────────────────────────┐ │
│  │ Correct creds → Login → Home ✅         │ │
│  │ Expected: Cookie set & redirect         │ │
│  └──────────────────────────────────────────┘ │
│                                                │
└─────────────────────────────────────────────────┘
```

---

## 📊 Database Schema (Visual)

```
Collection: students
┌──────────────────────────────────────────────────┐
│                                                  │
│  Document Example:                             │
│  {                                             │
│    _id: ObjectId("507f1f77bcf86cd799439011"),  │
│    fullName: "John Doe",                       │
│    email: "john@example.com",                  │
│    password: "$2a$10$...hashed...",            │
│    mobileNumber: "9876543210",                 │
│    workStatus: "Fresher",                      │
│    createdAt: ISODate("2026-01-14T10:00:00Z"), │
│    updatedAt: ISODate("2026-01-14T10:00:00Z")  │
│  }                                             │
│                                                  │
│  Indexes:                                      │
│  ├─ _id (primary)                             │
│  └─ email (unique)                            │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start Timeline

```
0 min   ─ Start
        │
5 min   ├─ MongoDB Installed
        │
10 min  ├─ MongoDB Verified (npm run check-db)
        │
12 min  ├─ First Registration Attempt
        │
13 min  ├─ Registration Success
        │
15 min  ├─ First Login Attempt
        │
16 min  ├─ Login Success
        │
20 min  ├─ Verify Database Data
        │
60 min  └─ Complete All Tests ✅
```

---

## 📚 Documentation Roadmap

```
START_HERE.md (You are here!)
    ↓
    ├─→ QUICKSTART.md (Setup & Basic Testing)
    │
    ├─→ QUICK_REFERENCE.md (Commands & Solutions)
    │
    ├─→ DATABASE_SETUP.md (Technical Details)
    │
    ├─→ TESTING_CHECKLIST.md (15 Test Cases)
    │
    ├─→ SYSTEM_OVERVIEW.md (Architecture & Flows)
    │
    ├─→ FEATURES.md (What's Implemented)
    │
    └─→ IMPLEMENTATION_SUMMARY.md (Complete List)
```

---

## 🎯 Success Criteria

```
✅ MongoDB Connection: Working
✅ Registration Form: Functional
✅ Login Form: Functional
✅ Password Hashing: Implemented
✅ Data Persistence: Working
✅ Session Cookies: Set
✅ Error Handling: Complete
✅ Documentation: Comprehensive
✅ Tests: All Passing
✅ Ready: For Production
```

---

**Ready to start? Open QUICKSTART.md! 🚀**

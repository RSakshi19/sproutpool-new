# 🧪 Testing Checklist - SproutPool Authentication

## Pre-Testing Setup

- [ ] MongoDB installed
- [ ] MongoDB service running
- [ ] `npm run check-db` returns success
- [ ] Development server running on localhost:3002
- [ ] All files saved

---

## 📝 Test Case 1: Valid Registration

**Objective**: Register a new student with valid data

**Steps**:
1. [ ] Navigate to http://localhost:3002/register
2. [ ] Fill in form with:
   - Full Name: `Test Student 1`
   - Email: `student1@test.com`
   - Password: `password123`
   - Mobile Number: `9876543210`
   - Work Status: Select **Fresher**
3. [ ] Click **Register Now** button
4. [ ] Observe loading state

**Expected Result**:
- [ ] No errors displayed
- [ ] Success message appears
- [ ] Redirected to login page
- [ ] "Registration successful! Please login..." message shown

**Notes**: ___________________________

---

## 📝 Test Case 2: Duplicate Email Registration

**Objective**: Verify duplicate email prevention

**Steps**:
1. [ ] Navigate to http://localhost:3002/register
2. [ ] Try registering with same email as Test Case 1: `student1@test.com`
3. [ ] Fill other fields with different data
4. [ ] Click **Register Now**

**Expected Result**:
- [ ] Error message: "Email already registered"
- [ ] No redirect
- [ ] Form fields remain filled

**Notes**: ___________________________

---

## 📝 Test Case 3: Valid Login

**Objective**: Login with registered credentials

**Prerequisites**: Complete Test Case 1 first

**Steps**:
1. [ ] Navigate to http://localhost:3002/login
2. [ ] Enter email: `student1@test.com`
3. [ ] Enter password: `password123`
4. [ ] Click **Login** button
5. [ ] Observe loading state

**Expected Result**:
- [ ] No errors displayed
- [ ] Success message: "Login successful"
- [ ] Redirected to home page (/)
- [ ] Session cookie set (visible in browser DevTools)

**Notes**: ___________________________

---

## 📝 Test Case 4: Invalid Password Login

**Objective**: Verify password validation

**Prerequisites**: Test Case 1 registered student exists

**Steps**:
1. [ ] Navigate to http://localhost:3002/login
2. [ ] Enter email: `student1@test.com`
3. [ ] Enter password: `wrongpassword`
4. [ ] Click **Login** button

**Expected Result**:
- [ ] Error message: "Invalid credentials"
- [ ] No redirect
- [ ] Remain on login page

**Notes**: ___________________________

---

## 📝 Test Case 5: Non-existent Email Login

**Objective**: Verify email existence check

**Steps**:
1. [ ] Navigate to http://localhost:3002/login
2. [ ] Enter email: `nonexistent@test.com`
3. [ ] Enter password: `anypassword`
4. [ ] Click **Login** button

**Expected Result**:
- [ ] Error message: "Invalid credentials"
- [ ] No redirect
- [ ] Remain on login page

**Notes**: ___________________________

---

## 📝 Test Case 6: Missing Form Fields - Registration

**Objective**: Verify field validation

**Steps**:
1. [ ] Navigate to http://localhost:3002/register
2. [ ] Leave **Full Name** empty
3. [ ] Fill other fields
4. [ ] Click **Register Now**

**Expected Result**:
- [ ] Form validation error (HTML5)
- [ ] API call not made
- [ ] Form not submitted

**Repeat for**:
- [ ] Missing Email
- [ ] Missing Password
- [ ] Missing Mobile Number

**Notes**: ___________________________

---

## 📝 Test Case 7: Work Status Selection

**Objective**: Verify work status selection works

**Steps**:
1. [ ] Navigate to http://localhost:3002/register
2. [ ] Click on **Fresher** option
3. [ ] Observe visual change
4. [ ] Click on **Experienced** option
5. [ ] Observe visual change
6. [ ] Fill rest of form
7. [ ] Submit with each work status

**Expected Result**:
- [ ] Selection highlights change color
- [ ] Selected option shows primary color
- [ ] Registration succeeds for both options
- [ ] Database stores correct work status

**Notes**: ___________________________

---

## 📝 Test Case 8: Mobile Number Validation

**Objective**: Verify phone number validation

**Steps**:
1. [ ] Navigate to http://localhost:3002/register
2. [ ] Try with 9 digits: `987654321`
3. [ ] Try with 11 digits: `98765432101`
4. [ ] Try with non-numeric: `98765abc10`

**Expected Result**:
- [ ] Error/validation on each invalid entry
- [ ] 10-digit number accepted
- [ ] Form won't submit with invalid number

**Notes**: ___________________________

---

## 📝 Test Case 9: Multiple Student Registration

**Objective**: Verify multiple students can register

**Steps**:
1. [ ] Register Student 1 with email: `student1@test.com`
2. [ ] Login and verify
3. [ ] Logout (if implemented)
4. [ ] Navigate to register
5. [ ] Register Student 2 with email: `student2@test.com`
6. [ ] Login and verify
7. [ ] Repeat with Student 3: `student3@test.com`

**Expected Result**:
- [ ] All three students register successfully
- [ ] Each can login with their credentials
- [ ] No conflicts between accounts
- [ ] All data persisted in database

**Notes**: ___________________________

---

## 📝 Test Case 10: Database Persistence

**Objective**: Verify data is saved in MongoDB

**Steps**:
1. [ ] Register a student with email: `persist@test.com`
2. [ ] Open MongoDB shell (mongosh)
3. [ ] Run commands:
   ```
   use sproutpool-db
   db.students.find()
   ```
4. [ ] Search for the student email

**Expected Result**:
- [ ] Student document found in database
- [ ] All fields present (fullName, email, mobileNumber, etc.)
- [ ] Password is hashed (not plain text)
- [ ] createdAt and updatedAt timestamps exist

**Notes**: ___________________________

---

## 📝 Test Case 11: Session Cookie

**Objective**: Verify session cookie is set

**Prerequisites**: Successfully login

**Steps**:
1. [ ] Login successfully
2. [ ] Open Browser DevTools (F12)
3. [ ] Go to Application/Storage tab
4. [ ] Find Cookies
5. [ ] Look for cookie named: `studentId`

**Expected Result**:
- [ ] Cookie named `studentId` exists
- [ ] Cookie is HTTP-only (no script access)
- [ ] Cookie has expiration (7 days)
- [ ] Cookie value is valid ObjectId

**Notes**: ___________________________

---

## 📝 Test Case 12: Form Error Messages

**Objective**: Verify error message display

**Steps**:
1. [ ] Navigate to register
2. [ ] Try duplicate email registration
3. [ ] Navigate to login
4. [ ] Try invalid credentials

**Expected Result**:
- [ ] Error messages appear in red box
- [ ] Messages are clear and specific
- [ ] Messages disappear when user starts typing
- [ ] Error boxes styled consistently

**Notes**: ___________________________

---

## 📝 Test Case 13: Form Loading State

**Objective**: Verify loading state during submission

**Steps**:
1. [ ] Navigate to register
2. [ ] Fill form with valid data
3. [ ] Click **Register Now**
4. [ ] Quickly check button text

**Expected Result**:
- [ ] Button shows "Registering..." text
- [ ] Button is disabled during submission
- [ ] Button returns to normal after completion

**Repeat for**: Login button

**Notes**: ___________________________

---

## 📝 Test Case 14: Email Format Validation

**Objective**: Verify email validation

**Steps**:
1. [ ] Try these email formats:
   - [ ] `test@example.com` - Valid ✓
   - [ ] `test.example.com` - Invalid (no @)
   - [ ] `test@` - Invalid (no domain)
   - [ ] `@example.com` - Invalid (no username)

**Expected Result**:
- [ ] Valid format accepted
- [ ] Invalid formats show validation error
- [ ] HTML5 validation prevents invalid submission

**Notes**: ___________________________

---

## 📝 Test Case 15: Success Message After Registration

**Objective**: Verify success feedback

**Prerequisites**: Complete registration

**Steps**:
1. [ ] Register a new student
2. [ ] Observe redirect to login
3. [ ] Check login page for success message

**Expected Result**:
- [ ] Green success box appears on login page
- [ ] Message: "Registration successful! Please login with your credentials."
- [ ] Message is clear and visible
- [ ] Can close and proceed to login

**Notes**: ___________________________

---

## 🔄 Regression Testing

After each code change, verify:

- [ ] Registration still works
- [ ] Login still works
- [ ] Duplicate email still rejected
- [ ] Invalid credentials still rejected
- [ ] Database still persists data
- [ ] Passwords still hashed
- [ ] Session cookies still set
- [ ] Error messages still display
- [ ] Loading states still show

---

## 🐛 Bug Report Template

If you find a bug:

```
**Title**: [Brief description of the issue]

**Steps to Reproduce**:
1. Step 1
2. Step 2
3. Step 3

**Expected Result**: [What should happen]

**Actual Result**: [What actually happened]

**Browser/System**: [Browser and OS info]

**Screenshots**: [If applicable]

**Severity**: [Critical/High/Medium/Low]
```

---

## ✅ Final Sign-Off

- [ ] All 15 test cases passed
- [ ] No bugs found
- [ ] Database working correctly
- [ ] Security measures verified
- [ ] Ready for production

---

## 📊 Test Results Summary

| Test Case | Status | Notes |
|-----------|--------|-------|
| 1. Valid Registration | ⬜ | Pending |
| 2. Duplicate Email | ⬜ | Pending |
| 3. Valid Login | ⬜ | Pending |
| 4. Invalid Password | ⬜ | Pending |
| 5. Non-existent Email | ⬜ | Pending |
| 6. Missing Fields | ⬜ | Pending |
| 7. Work Status | ⬜ | Pending |
| 8. Phone Validation | ⬜ | Pending |
| 9. Multiple Students | ⬜ | Pending |
| 10. Database Persist | ⬜ | Pending |
| 11. Session Cookie | ⬜ | Pending |
| 12. Error Messages | ⬜ | Pending |
| 13. Loading States | ⬜ | Pending |
| 14. Email Validation | ⬜ | Pending |
| 15. Success Message | ⬜ | Pending |

---

**Testing Date**: ___________________  
**Tested By**: ___________________  
**Results**: ⬜ Pending / ✅ All Pass / ⚠️ Some Issues

---

**Notes & Issues**:
_______________________________________________
_______________________________________________
_______________________________________________

---

**Sign-Off Date**: ___________________

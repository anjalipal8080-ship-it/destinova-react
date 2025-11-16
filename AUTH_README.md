# Destinova - Authentication Update

## Changes Made

This project has been updated to show **Login and Signup pages** at startup before accessing the main travel website.

### New Features Added:

1. **Login Page** (`src/components/Login.jsx`)
   - Email and password fields
   - "Remember me" checkbox
   - "Forgot password?" link
   - Toggle to Signup page
   - "Continue as Guest" button

2. **Signup Page** (`src/components/Signup.jsx`)
   - Full name, email, password, and confirm password fields
   - Password validation (minimum 6 characters)
   - Terms and conditions checkbox
   - Toggle to Login page
   - "Continue as Guest" button

3. **Auth Wrapper** (`src/components/Auth.jsx`)
   - Manages authentication state
   - Toggles between Login and Signup views
   - Handles authentication callbacks

4. **Updated App.jsx**
   - Shows Auth component on startup
   - Only displays main website after login/signup or guest access
   - Maintains user authentication state

### How to Use:

1. **Extract the zip file:**
   ```bash
   unzip destinova-project.zip
   cd sandbox
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

### User Flow:

1. Application starts with **Login page** (blue gradient background)
2. User can:
   - Login with email/password
   - Switch to Signup page
   - Continue as Guest (skip authentication)
3. After authentication, the main Destinova travel website is displayed

### Design:

- **Login Page**: Blue/Indigo gradient background
- **Signup Page**: Purple/Pink gradient background
- Both pages feature modern, responsive design with Tailwind CSS
- Smooth transitions and hover effects
- Mobile-friendly layout

### Files Modified/Created:

- ✅ `src/components/Login.jsx` (NEW)
- ✅ `src/components/Signup.jsx` (NEW)
- ✅ `src/components/Auth.jsx` (NEW)
- ✅ `src/App.jsx` (MODIFIED - added authentication logic)

### Note:

This is a frontend-only implementation. In a production environment, you would need to:
- Connect to a backend API for actual authentication
- Implement secure password hashing
- Add JWT tokens or session management
- Implement proper error handling and validation

---

**Project Location:** `/vercel/sandbox/`
**Zip File:** `/vercel/sandbox/destinova-project.zip`

# Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Configure API URL (if needed)
Edit `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Start Dev Server
```bash
npm run dev
```

🎉 App runs on `http://localhost:5173`

---

## 📝 What Was Built

| Component | File | Purpose |
|-----------|------|---------|
| **Axios Setup** | `src/api.js` | HTTP client with JWT interceptors |
| **Auth State** | `src/AuthContext.jsx` | Global auth context + useAuth hook |
| **Route Guard** | `src/components/PrivateRoute.jsx` | Protects authenticated routes |
| **Login Page** | `src/pages/Login.jsx` | Email/password login form |
| **Register Page** | `src/pages/Register.jsx` | User registration form |
| **Modules Page** | `src/pages/Modules.jsx` | Subscription modules (protected) |
| **Router** | `src/App.jsx` | React Router with all routes |
| **Styles** | `src/pages/Auth.css` + `Modules.css` | All UI styling |

---

## 🔐 How Authentication Works

1. **User registers/logs in** → JWT token received
2. **Token stored** in `localStorage`
3. **Axios interceptor** adds token to every API request
4. **Protected routes** check token and redirect if missing
5. **Token expires** → Auto-refresh or redirect to login
6. **User logs out** → Clear token from storage

---

## 📡 Required Backend Endpoints

Your backend needs these endpoints:

```
POST   /api/auth/register         Create account
POST   /api/auth/login            Login user
POST   /api/auth/refresh          Refresh JWT token
GET    /api/modules               List modules
POST   /api/modules/:id/subscribe Subscribe to module
```

---

## 🚀 Routes Available

| Route | Access | Component |
|-------|--------|-----------|
| `/login` | Public | Login form |
| `/register` | Public | Register form |
| `/modules` | Protected | Modules dashboard |
| `/` | Any | Redirects to /modules or /login |

---

## 💡 Using the Auth Context

```jsx
import { useAuth } from './AuthContext';

function MyComponent() {
  const { 
    user,           // Current user object
    token,          // JWT token
    isAuthenticated,// Boolean
    login,          // async login(email, password)
    register,       // async register(email, password, confirmPassword)
    logout          // logout()
  } = useAuth();
  
  return <div>Welcome, {user?.email}</div>;
}
```

---

## 🐛 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| "Cannot find module axios" | Run `npm install` |
| Login not working | Check `.env` API URL matches backend |
| Protected route shows login | Token may be expired or invalid |
| CORS errors | Backend must allow frontend origin |
| Token not being sent | Check localStorage has `token` key |

---

## 📦 Dependencies

```json
{
  "axios": "^1.6.5",
  "react": "^19.2.6",
  "react-dom": "^19.2.6",
  "react-router-dom": "^6.20.0"
}
```

---

## 🎯 Next: Backend Requirements

Backend should return tokens like:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": "123", "email": "user@example.com" }
}
```

---

## ✅ Testing Checklist

- [ ] Register new account
- [ ] Login with credentials
- [ ] See modules on protected page
- [ ] Subscribe to module
- [ ] Logout redirects to login
- [ ] Token in localStorage persists
- [ ] Direct URL to /modules works if logged in

---

## 📚 Full Documentation

See `SETUP.md` for detailed setup and troubleshooting guide.

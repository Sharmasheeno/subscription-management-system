# Subscription Management Frontend

A React-based frontend for subscription management with JWT authentication, protected routes, and module subscription management.

## Features

- ✅ User Registration & Login with JWT tokens
- ✅ Protected routes using PrivateRoute component
- ✅ Axios API client with JWT interceptors
- ✅ AuthContext for global authentication state
- ✅ Subscription Modules page with module listing
- ✅ Auto token refresh on 401 responses
- ✅ Responsive design

## Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
npm install
```

This will install:
- `react` & `react-dom` - UI framework
- `react-router-dom` - Client-side routing
- `axios` - HTTP client for API calls

### 2. Configure Environment

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Update `VITE_API_URL` to match your backend server URL.

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
frontend/src/
├── api.js                    # Axios instance with JWT interceptors
├── AuthContext.jsx           # Authentication context & hooks
├── App.jsx                   # Main app with React Router setup
├── pages/
│   ├── Login.jsx            # Login page
│   ├── Register.jsx         # Registration page
│   ├── Modules.jsx          # Subscription modules page
│   ├── Auth.css             # Login/Register styles
│   └── Modules.css          # Modules page styles
├── components/
│   └── PrivateRoute.jsx     # Route protection component
├── assets/                  # Static assets
├── index.css               # Global styles
└── main.jsx                # React entry point
```

## How It Works

### Authentication Flow

1. **Registration**: User fills the registration form → API call → JWT token stored
2. **Login**: User enters credentials → API call → JWT token stored in localStorage
3. **Protected Routes**: PrivateRoute checks token → redirects to login if missing
4. **API Calls**: Axios adds Bearer token to all requests
5. **Token Refresh**: On 401 error, attempts to refresh token automatically
6. **Logout**: Clears token and redirects to login

### Token Storage

- **Access Token**: Stored in `localStorage` as `token`
- **Refresh Token**: Stored in `localStorage` as `refreshToken` (optional)
- Tokens are automatically attached to all API requests via Axios interceptors

### Pages

#### Login (`/login`)
- Email and password form
- Links to registration page
- Error messages for failed logins
- Redirects to `/modules` on success

#### Register (`/register`)
- Email, password, and confirm password fields
- Password validation (minimum 6 characters)
- Confirmation check for matching passwords
- Links to login page
- Redirects to `/modules` on success

#### Modules (`/modules`)
- **Protected Route** - requires authentication
- Displays available subscription modules
- Shows module name, description, price, and status
- Subscribe button for each module
- User info and logout button in header
- Responsive grid layout

### API Endpoints Required

Your backend should implement these endpoints:

```
POST   /api/auth/register        - Register new user
POST   /api/auth/login           - Login user
POST   /api/auth/refresh         - Refresh JWT token
GET    /api/modules              - Get all subscription modules
POST   /api/modules/:id/subscribe - Subscribe to module
```

**Response Format Example:**

Login/Register Response:
```json
{
  "token": "jwt_token_here",
  "refreshToken": "refresh_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com"
  }
}
```

Modules Response:
```json
{
  "modules": [
    {
      "id": "1",
      "name": "Basic Plan",
      "description": "Basic subscription features",
      "price": 9.99,
      "status": "active"
    }
  ]
}
```

## Build for Production

```bash
npm run build
```

Builds the app for production to the `dist` folder.

## Lint Code

```bash
npm run lint
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

## Error Handling

- **Network Errors**: Displayed as error messages in forms
- **401 Unauthorized**: Automatic token refresh attempt, then redirect to login
- **Validation Errors**: Client-side validation before submission
- **API Errors**: Server error messages displayed in UI

## Security Notes

⚠️ **Important for Production:**
- Use HTTPS only in production
- Set `httpOnly` flag on cookies (if using cookies instead of localStorage)
- Implement CSRF protection
- Add rate limiting on auth endpoints
- Use secure password requirements
- Consider using httpOnly cookies instead of localStorage for token storage

## Development Notes

- The app uses Vite as the build tool for fast development
- React Router v6 for navigation
- Axios for HTTP requests with interceptor middleware
- Context API for state management (no Redux needed for this scope)

## Troubleshooting

### "Cannot find module" errors
- Run `npm install` again
- Clear node_modules and reinstall: `rm -r node_modules && npm install`

### API connection issues
- Verify backend is running on `http://localhost:5000`
- Check `.env` file has correct `VITE_API_URL`
- Check browser console for network errors

### Login/Register not working
- Verify backend endpoints exist and return correct response format
- Check network tab in browser DevTools
- Verify JWT token format matches what Axios expects

### Protected routes showing login page
- Check that token is saved in localStorage
- Verify token is valid and not expired
- Check that API `/auth/refresh` endpoint works (if token expired)

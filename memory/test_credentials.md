# Test Credentials - FraternitéMédia

## Admin Account
- **Email**: admin@fraternitemedia.com
- **Password**: Admin@2025!
- **Role**: admin

## Editor Account
- **Email**: editor@fraternitemedia.com
- **Password**: Editor@2025!
- **Role**: editor

## Auth Endpoints
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout
- GET /api/auth/me

## Login Flow
1. POST /api/auth/login with {email, password}
2. Cookie `access_token` is set + token returned in JSON
3. Frontend uses withCredentials and stores token in localStorage as fallback

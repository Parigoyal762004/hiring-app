# Hiring App

A clean, minimal full-stack auth app with signup, login, JWT-based authentication, and role-based access.

## Features

- User signup with role selection (User / Admin)
- Password hashing with bcrypt
- JWT-based authentication
- Protected dashboard route
- Clean, Gen-Z aesthetic UI with Tailwind CSS
- Full error handling

## Tech Stack

**Backend:**
- Node.js + Express
- Prisma ORM
- PostgreSQL
- JWT authentication
- bcrypt for password hashing

**Frontend:**
- React + Vite
- React Router
- Tailwind CSS

## Setup

### Backend: How to run

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```
   Update `DATABASE_URL` with your PostgreSQL connection string.

4. Push the database schema:
   ```bash
   npm run db:push
   ```

5. Start the server:
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend: How to run

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```
   The default `VITE_API_URL=http://localhost:5000` should work.

4. Start the dev server:
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

## Usage

1. Visit `http://localhost:5173`
2. Click **Sign up** and create an account (choose User or Admin role)
3. Or click **Login** if you already have an account
4. You'll be redirected to your dashboard showing your name and role

## API Endpoints

- `POST /auth/signup` - Create a new user
- `POST /auth/login` - Login and get JWT token
- `GET /api/me` - Get current user (requires JWT in Authorization header)
- `GET /health` - Health check

## Environment Variables

### Backend (.env)
```
DATABASE_URL="your-postgres-connection-string"
JWT_SECRET="your-secret-key"
PORT=5000
FRONTEND_URL="http://localhost:5173"
NODE_ENV="development"
```

### Frontend (.env)
```
VITE_API_URL="http://localhost:5000"
```

## Notes

- JWT tokens expire after 7 days
- Tokens are stored in localStorage on the frontend
- All API responses include user info (id, name, email, role)
- The app uses CORS to allow requests between frontend and backend

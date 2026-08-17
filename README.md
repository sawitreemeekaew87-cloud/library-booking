# LibrarySpace

A full-stack library room booking application. Users can register, sign in, browse available rooms, make reservations, and review their own bookings.

## Features

- User registration and login with JWT authentication
- Browse rooms and view capacity and room type
- Create room bookings with date, time, attendee count, and purpose
- View personal booking history
- Automatically seeds sample rooms on first server start

## Tech stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Authentication: JSON Web Tokens and bcryptjs

## Run locally

1. Install backend dependencies:

   ```bash
   cd backend
   npm install
   ```

2. Create `backend/.env` and set your MongoDB connection string:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secure_secret
   ```

3. Start the API:

   ```bash
   npm start
   ```

4. Open `frontend/index.html` in a browser. The frontend expects the API at `http://localhost:5000`.

## Project structure

```text
frontend/  Browser UI and client-side JavaScript
backend/   Express API, database models, and authentication
```

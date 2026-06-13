# Secure Online Voting System

A secure online voting platform built using Node.js, Express.js, MongoDB, Passport.js, and Google OAuth 2.0. The system ensures authenticated voting and prevents duplicate votes while maintaining data integrity.

## Features

- 🔐 Google OAuth 2.0 Authentication
- 👤 Secure login using Passport.js
- 🗳️ Create and manage elections
- 👥 Team and voter management
- 🚫 Duplicate vote prevention
- 📊 Session-based access control
- 🗄️ MongoDB database integration
- 🔄 RESTful API architecture

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- Google OAuth 2.0

## Project Structure

```
secure-online-voting-system/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── index.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/uddipta089/secure-online-voting-system.git
```

2. Navigate to the project directory:

```bash
cd secure-online-voting-system
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and add:

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_SECRET_KEY=your_google_secret_key
MONGODB_URI=your_mongodb_connection_string
PORT=5000
SESSION_SECRET=your_session_secret
```

5. Start the application:

```bash
npm start
```

## API Routes

### Authentication
- `GET /auth/google`
- `GET /auth/google/callback`

### Elections
- `POST /elections`
- `GET /elections`
- `PUT /elections/:id`
- `DELETE /elections/:id`

### Voting
- `POST /vote`
- `GET /vote/results`

## Future Enhancements

- Admin Dashboard
- Real-time vote analytics
- Email notifications
- Election scheduling
- Multi-factor authentication

## Author

**Uddipta Pathak**

- GitHub: https://github.com/uddipta089
- LinkedIn: https://www.linkedin.com/in/uddipta-pathak/
---

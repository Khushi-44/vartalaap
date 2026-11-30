# Vartalaap

> Har baat, dil se.

A real-time chat application built with the MERN stack and Socket.io.

**Live demo:** https://vartalaap-eivz.onrender.com
**Demo login:** demo@gmail.com / demo123

> Hosted on a free plan, so the first load may take 30-50 seconds while the server wakes up.

## Screenshots

| Login | Signup |
|---|---|
| ![Login](screenshots/login.png) | ![Signup](screenshots/signup.png) |

**Chat with online status and typing indicator**

![Chat](screenshots/typing.png)

**Mobile view**

| Login | Contacts | Chat |
|---|---|---|
| ![Mobile login](screenshots/mobile-login.png) | ![Mobile contacts](screenshots/mobile-contacts.png) | ![Mobile chat](screenshots/mobile-chat.png) |

## Features

- **Authentication:** signup, login and logout using JWT in HTTP-only cookies, bcrypt password hashing and protected routes
- **Real-time messaging** with Socket.io
- **Online / offline status** that works correctly across multiple tabs
- **Typing indicator**
- **Message history** stored in MongoDB
- **Delete message** for both users, updated live
- **Emoji picker**
- **User search**
- **Responsive UI** that switches between contacts list and chat on mobile

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Zustand, React Router, Axios, Socket.io Client
- **Backend:** Node.js, Express, Socket.io, JWT, bcrypt
- **Database:** MongoDB Atlas with Mongoose
- **Deployment:** Render (frontend and backend served from a single service)

## Run Locally

**1. Clone the repo**
```bash
git clone https://github.com/Khushi-44/vartalaap.git
cd vartalaap
```

**2. Backend**
```bash
cd backend
npm install
```
Create a `.env` file inside `backend`:
```
PORT=5001
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```
Then run:
```bash
npm run dev
```

**3. Frontend** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
vartalaap/
├── backend/
│   └── src/
│       ├── config/        # database and socket setup
│       ├── controllers/   # auth and message logic
│       ├── middleware/    # JWT route protection
│       ├── models/        # User and Message schemas
│       └── routes/
└── frontend/
    └── src/
        ├── components/    # Navbar, Sidebar, ChatContainer, MessageInput
        ├── pages/         # Login, Signup, Home
        ├── store/         # Zustand stores (auth, chat)
        └── lib/           # axios setup
```

## What I Learned

- Building real-time features with WebSockets and handling multiple connections per user
- Cookie-based JWT authentication and protected routes
- Global state management with Zustand
- Deploying a full-stack app as a single service

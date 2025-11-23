# Social Media App

A full-stack social media application built with the MERN stack (MongoDB/Firebase, Express, React, Node.js) and Socket.io for real-time capabilities.

## 🚀 Tech Stack

### Frontend
- **React** (Vite)
- **Tailwind CSS** for styling
- **Firebase Auth** for authentication
- **Socket.io Client** for real-time communication

### Backend
- **Node.js** & **Express**
- **Socket.io** for real-time features
- **Firebase Admin** (planned) for server-side operations

### Database & Services
- **Firebase Firestore** (Database)
- **Firebase Storage** (Image/Video storage)
- **Firebase Authentication** (User management)

## 🛠️ Features

- **User Authentication**: Login, Register, Google Auth.
- **Real-time Chat**: Instant messaging using Socket.io.
- **Social Feed**: Post updates and view friends' posts.
- **Stories**: Share ephemeral photos/videos (like Instagram Stories).
- **Friend System**: Send and accept friend requests.

## 📦 Installation & Setup

### Prerequisites
- Node.js installed
- Firebase project set up

### 1. Clone the repository
```bash
git clone https://github.com/macamisp/social-media-apps.git
cd social-media-apps
```

### 2. Backend Setup
```bash
cd server
npm install
# Create a .env file if needed for PORT or Firebase Admin keys
npm run dev
```
The server runs on `http://localhost:3001`.

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
The client runs on `http://localhost:5173`.

## 📝 Configuration

Make sure to update `client/src/firebase.js` with your own Firebase project configuration keys.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

# 📝 Task Manager — MERN Stack

A simple full-stack Task Manager app built with MongoDB, Express, React, and Node.js. Supports full CRUD — create, read, update, and delete tasks with a clean UI.

## 🔗 Live Demo

- **Frontend:** https://task-manager899.netlify.app
- **Backend:** https://task-manager-backend-gwj2.onrender.com

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Axios |
| Backend | Node.js, Express |
| Database | MongoDB Atlas |
| Deployment | Netlify (frontend), Render (backend) |

## ✨ Features

- Add new tasks
- Mark tasks as completed
- Edit task titles inline
- Delete tasks

## 📁 Project Structure

```
mern-crud/
├── backend/        # Express + Mongoose API
│   ├── models/
│   ├── routes/
│   └── server.js
└── frontend/       # React + Vite UI
    ├── src/
    │   ├── App.jsx
    │   └── api.js
    └── index.html
```

## 🚀 Run Locally

**Backend**
```bash
cd backend
npm install
node server.js
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

Set your `backend/.env`:
```
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
```

Set your `frontend/.env`:
```
VITE_API_URL=http://localhost:5000/api
```
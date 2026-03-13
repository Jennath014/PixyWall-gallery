# PixyWall

PixyWall is a **full-stack image sharing** web app built with **React (Vite)** on the frontend and **Express + MySQL** on the backend. Users can register/login, upload images, download images, save favorites, and manage their profile.

---

## 🚀 Features

- ✅ User authentication (JWT)
- ✅ Image upload/download with metadata
- ✅ Save/unsave images (favorites)
- ✅ Profile management (bio, avatar, DOB, etc.)
- ✅ MySQL-based storage with schema auto-creation script
- ✅ Simple REST API for integration with any client

---

## 🧩 Project structure

```
/ (root)
  ├─ backend/           # Express API + MySQL integration
  ├─ frontend/          # React (Vite) UI
  └─ package.json       # (minimal root deps)
```

---

## 🛠️ Prerequisites

- Node.js (v18+ recommended)
- npm (or yarn)
- MySQL server (local or remote)

---

## ✅ Backend (API)

### 1) Install dependencies

```bash
cd backend
npm install
```

### 2) Configure environment variables

Create a `.env` file in `backend/` with at least the following:

```env
PORT=4000
JWT_SECRET=your_secret_key_here
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=     # or your MySQL password
DB_NAME=pixywall_db
UPLOAD_DIR=uploads
```

> 💡 `UPLOAD_DIR` is optional and defaults to `uploads`.

### 3) Create the database and tables

Run the setup script (creates database + required tables):

```bash
node setupDatabase.js
```

### 4) Start the server

```bash
npm run dev
```

The API will run on `http://localhost:<PORT>` (default `4000` if set in `.env`).

---

## 🧩 Frontend (React)

### 1) Install dependencies

```bash
cd frontend
npm install
```

### 2) Configure API base URL (optional)

By default, the frontend expects the backend at the same origin (relative paths). If you run the backend on a different host/port, update any Axios base URL in `frontend/src/api.js`.

### 3) Start the dev server

```bash
npm run dev
```

Then open the URL shown in your terminal (usually `http://localhost:5173`).

---

## 🧪 API Endpoints (Overview)

### Auth
- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — login and receive JWT

### Users (authenticated)
- `GET /api/users/me` — get profile
- `PUT /api/users/update` — update profile (supports avatar upload)

### Images
- `GET /api/images` — list all images
- `POST /api/images/upload` — upload a new image (auth required)
- `GET /api/images/:id/download` — download an image
- `POST /api/images/:id/save` — save (favorite) an image
- `DELETE /api/images/:id/unsave` — remove saved image
- `GET /api/images/saved` — list saved images (auth required)
- `GET /api/images/my` — list your uploads (auth required)
- `DELETE /api/images/:id/delete` — delete an image you own (auth required)

---

## 🧩 Notes / Tips

- Uploaded images are stored in `backend/uploads/`.
- JWT is verified using `JWT_SECRET`.
- The backend automatically creates `uploads/` folder at startup if missing.

---

## 📝 License

MIT

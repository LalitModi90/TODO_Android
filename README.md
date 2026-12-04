# TODO_Android

A full-stack Todo application built with **React Native (Expo)**, **Redux Toolkit**, **Node.js / Express**, and **MongoDB (Mongoose)**.

---

## Tech Stack

- **Frontend (`frontend/`):** React Native (`0.88.1`), Expo (`~58.1.1`), Redux Toolkit, `@rneui/themed`
- **Backend (`backend/`):** Node.js (`>=18`), Express (`5.x`), Mongoose (`9.x`), Helmet, CORS, dotenv
- **Database:** MongoDB Atlas

---

## Project Structure

```text
TodoApp/
├── backend/
│   ├── src/
│   │   ├── config/         # Environment & MongoDB connection (env.js, db.js)
│   │   ├── controllers/    # HTTP request handlers (taskController.js)
│   │   ├── middlewares/    # 404 & centralized error handler (errorHandler.js)
│   │   ├── models/         # Mongoose Task schema & model (taskModel.js)
│   │   ├── routes/         # Express routes (taskRoutes.js)
│   │   ├── services/       # Business logic (taskService.js)
│   │   └── app.js          # Express app setup
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── app/            # Redux store (store.js)
    │   ├── components/     # AddTask.jsx, renderTask.jsx
    │   ├── constants/      # Theme config (theme.jsx)
    │   ├── features/
    │   │   ├── screens/    # HomeScreen.jsx
    │   │   └── tasks/      # Redux slice & async thunks (tasksSlice.jsx)
    │   └── services/       # API client (taskApi.js)
    ├── .env.example
    ├── App.js
    ├── app.json
    └── package.json
```

---

## API Endpoints

Base URL: `/api/tasks`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check (`status: "ok"`) |
| `GET` | `/api/tasks` | Get all tasks |
| `POST` | `/api/tasks` | Create a new task (`title`, `description`) |
| `PUT` | `/api/tasks/:id` | Update a task |
| `PATCH` | `/api/tasks/:id/toggle` | Toggle task `completed` status |
| `DELETE` | `/api/tasks/:id` | Delete a task |

---

## Local Setup

### 1. Backend
```powershell
cd backend
npm install
```
Create a `.env` file from `.env.example`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/TODO
```
Start the backend server:
```powershell
npm run dev
```

### 2. Frontend
```powershell
cd frontend
npm install --legacy-peer-deps
```
Start Expo:
```powershell
# Web
npx expo start --web

# Mobile (Expo Go on same Wi-Fi)
npx expo start -c

# Mobile (over different network / 4G)
npx expo start --tunnel ngrok
```

> **Note:** For physical devices on local Wi-Fi, update the local IP in `frontend/src/services/taskApi.js` (or set `EXPO_PUBLIC_API_URL` in `frontend/.env`).

---

## Deployment

1. **Backend (Render / Railway):**
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment variables: `MONGODB_URI`, `PORT`
   - Allow `0.0.0.0/0` in MongoDB Atlas Network Access.
2. **Frontend (Expo / EAS):**
   - Set `EXPO_PUBLIC_API_URL=https://<your-backend-domain>/api/tasks`
   - Web build: `npx expo export --platform web`
   - Android build: `eas build --platform android --profile preview`

---

## Live Links

- **Backend API:** https://todo-android.onrender.com
- **Android Build (EAS):** https://expo.dev/accounts/lalitmodi7878/projects/TodoApp/builds/f5299243-1fa6-4f09-b0dc-53a640151b47

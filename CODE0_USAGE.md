# CodeZero Usage Documentation – ApplyTrack Project

## Session Overview
CodeZero was used to perform a comprehensive codebase analysis of the ApplyTrack MERN-stack job application tracker. All findings are based on direct inspection of the project files; no code was implemented, modified, or debugged.

## 1. Project Architecture Analysis
- Identified the overall MERN stack structure:
  - **Frontend**: React with Vite (`client/src/`, `client/vite.config.js`)
  - **Backend**: Node.js and Express (`server/server.js`)
  - **Database**: MongoDB Atlas with Mongoose ODM
  - **API communication**: Axios (`client/src/services/api.js`)
- Verified the folder layout in both `server/` and `client/` directories.

## 2. Frontend and Backend Structure
- **Backend (`server/`)**:
  - `server.js` – main entry point containing all routes, schema, and server bootstrap.
  - `config/db.js` – exports a `connectDB` function (currently unused; connection is handled inline in `server.js`).
  - Empty directories: `routes/`, `models/`, `controllers/` (exist as placeholders but contain no files).
- **Frontend (`client/`)**:
  - `src/App.jsx` – main React component with dashboard, form, table, and status filtering.
  - `src/services/api.js` – Axios instance with `baseURL: "http://localhost:5000/api"`.
  - `src/main.jsx` – React entry point.
  - Empty/vital supporting files: `index.css`, `App.css`, `eslint.config.js`, `vite.config.js`.

## 3. MongoDB Schema and API Endpoints
- **Schema location**: Defined inline in `server/server.js` (lines 14–20), not in a separate model file.
- **Schema fields**:
  - `company` (String, required)
  - `role` (String, required)
  - `status` (enum: Applied / Shortlisted / Interview / Selected / Rejected, default: Applied)
  - `appliedDate` (String, auto default: today's date)
  - `notes` (String, default: "")
  - Auto-generated timestamps: `createdAt`, `updatedAt` (via `{ timestamps: true }`).
- **API endpoints** (all in `server/server.js`):
  - `GET /` – health check.
  - `GET /api/applications` – fetch all applications, sorted newest-first.
  - `POST /api/applications` – create a new application.
  - `PUT /api/applications/:id` – update an application by ID.
  - `DELETE /api/applications/:id` – delete an application by ID.

## 4. Backend Request Flow
1. Frontend (React) sends an Axios request (e.g., `api.post("/applications", form)`).
2. Axios routes the request to `http://localhost:5000/api/applications`.
3. Express matches the `app.post("/api/applications", ...)` handler in `server.js`.
4. Handler calls `Application.create(req.body)` to persist the document to MongoDB.
5. Server responds with HTTP 201 and the saved document.
6. Frontend receives the response, updates React state, and refreshes the dashboard.

## 5. Beginner-Friendly Interview Preparation
Five common questions and concise answers were drafted based on the actual code:

1. **How does the frontend communicate with the backend?**
   - via Axios with `baseURL: "http://localhost:5000/api"`, calling routes like `api.post("/applications", form)`.

2. **What does the Mongoose schema define, and where is it?**
   - Defines the document shape (company, role, status, appliedDate, notes) inline in `server/server.js` lines 14–20; `{ timestamps: true }` adds `createdAt`/`updatedAt`.

3. **Where are the API endpoints implemented?**
   - All five CRUD endpoints are defined directly in `server/server.js`; the `routes/`, `models/`, and `controllers/` folders exist but are currently empty.

4. **Explain the MongoDB connection process.**
   - `mongoose.connect(process.env.MONGO_URI)` at the end of `server.js`; if it fails, the process exits; success triggers `app.listen()`.

5. **Walk through adding a job application end-to-end.**
   - User submits form → `api.post("/applications", form)` → Express handler → `Application.create()` → MongoDB save → 201 response → frontend updates state.

## Methodology
- All analysis performed using CodeZero's file-reading and directory-listing tools.
- No assumptions were made beyond what exists in the committed code.
- No code modifications, bug fixes, or new features were introduced.

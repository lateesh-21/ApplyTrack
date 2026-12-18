ApplyTrack – Job Application Tracker

Overview

ApplyTrack is a MERN stack web application that helps students and job seekers manage and track their job and internship applications in one place.

Features

* Add new job and internship applications.
* View all saved applications.
* Edit application details and status.
* Delete applications.
* Search applications by company or role.
* Filter applications by status.
* Dashboard statistics.
* MongoDB database persistence.

Technology Stack

* Frontend: React.js, Vite, CSS
* Backend: Node.js, Express.js
* Database: MongoDB Atlas
* ODM: Mongoose
* API requests: Axios

Project Structure

* client/ – React frontend
* server/ – Express backend and MongoDB connection

Installation and Setup

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

2. Install backend dependencies

cd server
npm install

3. Configure environment variables

Create a .env file inside the server folder using .env.example as a reference.

Add your own MongoDB connection string.

4. Start the backend

npm run dev

5. Install frontend dependencies

Open another terminal:

cd client
npm install

6. Start the frontend

npm run dev

Open http://localhost:5173/ in your browser.

Security

Database credentials are stored in environment variables and should never be committed to GitHub.

Project Status

Core application features implemented.
## Screenshots

### Dashboard

![ApplyTrack Dashboard](screenshots/dashboard.png)
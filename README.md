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

Project Architecture

* React frontend: Displays the dashboard and application management interface.
* Axios: Sends HTTP requests from the frontend.
* Express backend: Handles API requests and application operations.
* Mongoose: Defines the application schema and interacts with MongoDB.
* MongoDB Atlas: Stores application records persistently.

Project Structure

* applytrack/client/ – React frontend
* server/ – Express backend and database connection
* screenshots/ – Application screenshots
* CODE0_USAGE.md – Code0 development activity documentation

Installation and Setup

1. Clone the repository

git clone https://github.com/lateesh-21/ApplyTrack.git
cd ApplyTrack

2. Install backend dependencies

cd server
npm install

3. Configure environment variables

Create a .env file inside the server folder using .env.example as a reference.

Add your MongoDB connection string and required environment variables.

4. Start the backend

npm run dev

5. Install frontend dependencies

Open another terminal:

cd applytrack/client
npm install

6. Start the frontend

npm run dev

Open http://localhost:5173/ in your browser.

Screenshots

Dashboard

AI Development Experience – Code0

Code0 VS Code Extension was used during development to assist with understanding and reviewing the application.

The development activities, prompts, assistance received, independent verification and outcomes are documented in CODE0_USAGE.md.

Testing and Verification

The following workflows were manually checked during development:

* Adding a job application.
* Viewing saved applications.
* Editing and deleting applications.
* Searching and filtering applications.
* Checking dashboard statistics.
* Verifying MongoDB persistence.
* Checking the responsive layout.

Known Limitations

* The application currently does not include user authentication.
* The backend routes and schema are currently defined inline in server/server.js.
* The application is configured for local development and does not currently have a public deployment.

Security

Database credentials are stored in environment variables and should never be committed to GitHub. Use .env.example as a template and provide your own credentials.
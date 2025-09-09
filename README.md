# Candidate Management System

A full-stack web application to manage job candidates with CRUD operations (Create, Read, Update, Delete). This project serves as a digital filing cabinet for recruiters to store, view, and organize candidate information efficiently.
Built with: React.js (frontend), Node.js + Express.js (backend), SQLite (database), and Swagger API for testing.
Table of Contents
1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [Project Architecture](#project-architecture)
5. [Database Structure](#database-structure)
6. [Installation & Setup](#installation--setup)
7. [Frontend Structure](#frontend-structure)
8. [Backend Structure](#backend-structure)
9. [API Endpoints & Swagger Testing](#api-endpoints--swagger-testing)
10. [Usage](#usage)
11. [Common Errors & Troubleshooting](#common-errors--troubleshooting)

Project Overview
The goal of this project is to create a complete end-to-end application that allows recruiters to manage candidates. The project demonstrates:
* Database design (SQLite)
* RESTful API development with Express.js
* Frontend development with React.js
* Integration between frontend, backend, and database
* API testing using Swagger
The application supports adding, viewing, editing, and deleting candidate records.

Features
* Add Candidate: Input candidate details (name, email, phone, status, resume link) and save to the database.
* View Candidates: Display all candidates in a sortable table.
* Edit Candidate: Update existing candidate information.
* Delete Candidate: Remove a candidate from the database.
* Swagger API: Test backend endpoints interactively.

Technology Stack

| Layer    | Technology           |
| -------- | -------------------- |
| Frontend | React.js             |
| Backend  | Node.js + Express.js |
| Database | SQLite               |
| API Docs | Swagger UI           |
| Styling  | CSS                  |

Project Architecture

```
Candidate-Management/
├── backend/
│   ├── server.js            # Node.js + Express backend
│   ├── database.sqlite3     # SQLite database file
│   └── package.json         # Backend dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # React components (CandidateList, CandidateForm)
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json         # Frontend dependencies
│   └── public/
└── README.md

Database Structure

Table: candidates

| Column          | Type    | Description                          |
| --------------- | ------- | ------------------------------------ |
| id              | INTEGER | Unique ID (Primary Key)              |
| name            | TEXT    | Candidate full name                  |
| email           | TEXT    | Candidate email (unique)             |
| phone_number   | TEXT    | Candidate phone number               |
| current_status | TEXT    | Status (Applied, Interviewing, etc.) |
| resume_link    | TEXT    | URL link to candidate resume         |

Installation & Setup

1. Clone the Repository
git clone <your-repository-url>
cd Candidate-Management
2. Backend Setup
cd backend
npm install
node server.js
* Server runs on: `http://localhost:5000`
* Swagger UI for API testing: `http://localhost:5000/api-docs`
3. Frontend Setup
cd ../frontend
npm install
npm start
* Frontend runs on: `http://localhost:3000`
Frontend Structure
* Components:

  * `CandidateList`: Displays all candidates in a table with Edit & Delete buttons.
  * `CandidateForm`: Form for adding or editing candidates.
* Functionality:
  * GET request to fetch candidates.
  * POST request to create a new candidate.
  * PUT request to update candidate details.
  * DELETE request to remove a candidate.

Backend Structure

* server.js:
  * Connects to SQLite database.
  * Creates `candidates` table if it doesn’t exist.
  * Implements RESTful API endpoints:
    * `GET /api/candidates`
    * `POST /api/candidates`
    * `PUT /api/candidates/:id`
    * `DELETE /api/candidates/:id`
  * Swagger API documentation setup.

API Endpoints & Swagger Testing

| Method | Endpoint             | Description            |
| ------ | -------------------- | ---------------------- |
| GET    | /api/candidates      | Fetch all candidates   |
| POST   | /api/candidates      | Create a new candidate |
| PUT    | /api/candidates/\:id | Update candidate by ID |
| DELETE | /api/candidates/\:id | Delete candidate by ID |

Swagger UI:
* Open `http://localhost:5000/api-docs` in your browser.
* Test each endpoint interactively with sample data.

Usage
1. Open frontend: `http://localhost:3000`
2. View all candidates on the home page.
3. Click Add Candidate to create a new entry.
4. Use Edit to update existing candidate information.
5. Use Delete to remove a candidate.
6. Test backend endpoints in Swagger for more control.

Common Errors & Troubleshooting

* `Candidate not found`
* Occurs when trying to edit or delete a candidate that doesn’t exist.
* `Unexpected token '<'`
* Usually caused when API URL points to the frontend instead of backend. Ensure your React app calls `http://localhost:5000/api/...`.
* Database Connection Errors
* Ensure SQLite database file exists and server has permission to access it.


If you want, I can **also create a Markdown version with badges, commands, and a “Tips for Running the Project” section** to make it very professional for GitHub.

Do you want me to do that next?

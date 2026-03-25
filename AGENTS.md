# Repository Guidelines

## Project Structure & Module Organization
The project is divided into two main parts:
- **frontend/**: Contains the client-side code (HTML, CSS, JavaScript).
- **backend/**: Contains the Node.js/Express server and MySQL connection logic.

## Build, Test, and Development Commands
- **Backend Setup**: `cd backend && npm install`
- **Run Server**: `cd backend && node server.js`
- **Database Setup**: Execute the queries in `db.sql` using MySQL Workbench.

## Coding Style & Naming Conventions
- Backend uses `Express` for routing and `mysql2` for database interactions.
- Frontend uses the native `fetch` API for communicating with the backend.
- Environment variables are managed via a `.env` file in the `backend/` directory.

## Database Schema
The system uses a MySQL database named `employee_leave_db` with a `leaves` table. Fields include `id`, `name`, `type`, `start_date`, `end_date`, `reason`, and `status`.
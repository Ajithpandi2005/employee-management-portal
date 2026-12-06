# Employee Management & Leave Tracking Portal

A full-stack admin portal built with React, Node.js, Express, and MongoDB for managing employee records and reviewing employee leave requests.

## 1. Project Overview

This application lets an administrator register employees, search and filter the employee directory, update or remove employee records, track live headcount statistics on a dashboard, and submit or review (approve/reject) leave requests. All data is stored in and fetched from MongoDB through REST APIs.

## 2. Features

- **Dashboard Summary**: Shows live counts from MongoDB for Total Employees, Development, Human Resources, Marketing, Finance, Sales, Active Employees, and Employees on Leave, along with recent employees and pending leave requests.
- **Employee Registration**: Form with frontend and backend validation for Name, Email, 10-digit Contact Number, Department, Designation, Joining Date, and Employment Status.
- **Employee Directory, Search & Filters**: Displays all employees from MongoDB with case-insensitive search (by Name, Email, or Employee ID) combined with Department and Employment Status filters.
- **Edit & Delete Employees**: Edit modal pre-filled with existing employee data (`PUT`) and confirmation modal before deleting (`DELETE`).
- **Leave Management**: Create leave requests for registered employees (`Casual Leave`, `Sick Leave`, `Earned Leave`), validate `endDate >= startDate`, and approve or reject `Pending` requests.
- **Responsive Layout**: Works across desktop, tablet, and mobile screens with scrollable tables, loading spinners, empty states, and notification banners.

## 3. Technology Stack

- **Frontend**: React.js (Vite), HTML5, CSS3, JavaScript (ES6+), Axios, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose

## 4. Backend Execution Steps

1. Start MongoDB locally (or set a MongoDB Atlas URI in `.env`).
2. Go to the `backend` folder and install packages:
   ```bash
   cd backend
   npm install
   ```
3. Copy `.env.example` to `.env` and set your `MONGODB_URI`.
4. (Optional) Seed 100 sample employees into MongoDB:
   ```bash
   node seed.js
   ```
5. Start the backend server:
   ```bash
   npm run dev
   ```
   The backend runs on `http://localhost:5000`.

## 5. Frontend Execution Steps

1. Open a new terminal, go to the `frontend` folder, and install packages:
   ```bash
   cd frontend
   npm install
   ```
2. Copy `.env.example` to `.env` and confirm `VITE_API_URL=http://localhost:5000/api`.
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

## 6. Environment Variable Configuration

### Backend (`backend/.env`)

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/employee_leave_portal
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

## 7. Folder Structure

```text
assignment/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── employeeController.js
│   │   └── leaveController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Employee.js
│   │   └── Leave.js
│   ├── routes/
│   │   ├── employeeRoutes.js
│   │   └── leaveRoutes.js
│   ├── .env.example
│   ├── app.js
│   ├── package.json
│   ├── seed.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard/
│   │   │   ├── Employees/
│   │   │   ├── Leaves/
│   │   │   └── common/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── screenshots/
├── .gitignore
└── README.md
```

## 8. API Documentation

### Employee Endpoints

- `GET /api/employees` - Fetch all employees (optional query params: `search`, `department`, `status`)
- `GET /api/employees/stats` - Fetch dashboard statistics
- `GET /api/employees/:id` - Fetch one employee by ID
- `POST /api/employees` - Create a new employee
- `PUT /api/employees/:id` - Update an employee
- `DELETE /api/employees/:id` - Delete an employee

Example `POST /api/employees` body:
```json
{
  "name": "Alex Kumar",
  "email": "alex.kumar@company.com",
  "contactNumber": "9876543210",
  "department": "Development",
  "designation": "Software Engineer",
  "joiningDate": "2026-01-15",
  "employmentStatus": "Active"
}
```

### Leave Endpoints

- `GET /api/leaves` - Fetch all leave requests (populated with employee details)
- `GET /api/leaves/:id` - Fetch one leave request
- `POST /api/leaves` - Create a new leave request (`Pending` by default)
- `PUT /api/leaves/:id` - Update a leave request
- `PATCH /api/leaves/:id/status` - Approve or reject a `Pending` leave request
- `DELETE /api/leaves/:id` - Delete a leave request

Example `POST /api/leaves` body:
```json
{
  "employee": "6752a1b2c3d4e5f6a7b8c9d0",
  "leaveType": "Casual Leave",
  "startDate": "2026-12-10",
  "endDate": "2026-12-12",
  "reason": "Family function"
}
```

Example `PATCH /api/leaves/:id/status` body:
```json
{
  "leaveStatus": "Approved"
}
```

## 9. Database Models Overview

- **Employee**: `name`, `email` (unique), `contactNumber` (10 digits), `department` (`Development`, `Human Resources`, `Marketing`, `Finance`, `Sales`), `designation`, `joiningDate`, `employmentStatus` (`Active`, `On Leave`, `Inactive`), `createdAt`, `updatedAt`
- **Leave**: `employee` (ObjectId ref to `Employee`), `leaveType` (`Casual Leave`, `Sick Leave`, `Earned Leave`), `startDate`, `endDate`, `reason`, `leaveStatus` (`Pending`, `Approved`, `Rejected`), `createdAt`, `updatedAt`

## 10. Project Screenshots

Add screenshots of the running app inside the `screenshots/` folder:

- `screenshots/01-dashboard.png` - Dashboard summary cards and pending leaves
- `screenshots/02-employees.png` - Employee registration form, search/filters, and directory table
- `screenshots/03-edit-employee.png` - Edit employee modal
- `screenshots/04-leaves.png` - Leave request form and leave requests table

## 11. Validation and Error Handling

- Required fields, email format, 10-digit phone numbers, and leave date ranges (`endDate >= startDate`) are validated on both the frontend and backend.
- Invalid MongoDB ObjectIds, duplicate employee emails, missing records, and invalid enum values return HTTP `400` or `404` JSON responses (`{ success: false, message }`) via centralized error middleware without exposing stack traces.

## 12. Assumptions Made During Development

- The application is an administrator-only portal without login/authentication.
- Employee IDs use MongoDB `_id` and are shown in a short readable format (`EMP-XXXXXX`), with search matching both the short format and full `_id`.
- Employment status and leave request status are tracked separately; approving a leave request does not automatically change an employee's employment status.
- Deleting an employee also removes their associated leave requests so no broken employee references remain.

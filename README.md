# Employee Management Dashboard

A React-based employee management system with login, CRUD operations, search/filter, and print functionality.

## Features

- Login page with basic authentication (mock - accepts any credentials)
- Dashboard showing total employees, active/inactive counts
- Add new employees with form validation
- Edit existing employee details
- Delete employees with confirmation
- Toggle employee active/inactive status
- Upload profile images with preview
- Search employees by name
- Filter by gender and status
- Print employee list
- Responsive design works on mobile/tablet
- Data stored in browser localStorage

## Tech Stack

- React 18.2.0
- React Router DOM 6.21.0
- Vite 5.0.0
- CSS (no frameworks)
- UUID for IDs
- Context API for state
- LocalStorage for data

## Prerequisites

- Node.js (v14+)
- npm or yarn

## How to Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

App runs on http://localhost:5173

## Project Structure

```
src/
├── components/      # EmployeeForm, EmployeeTable
├── context/         # AuthContext, EmployeeContext
├── pages/           # Login, Dashboard
├── App.jsx
├── main.jsx
└── styles.css
```

## Usage

Login with any username/password → Access dashboard → Add/Edit/Delete employees → Use search and filters → Print when needed

## Implementation Notes

- Used Context API to avoid prop drilling
- Same form component for both add and edit
- LocalStorage for data persistence
- Form validation on required fields
- Modals for add/edit forms
- Delete confirmation to prevent accidents
- Print styles hide unnecessary UI elements

## Known Issues

- Mock auth only (accepts any login)
- Data only in localStorage
- Images stored as base64
- No backend/API

## What Could Be Better

- Add real authentication
- Connect to actual backend/database
- Export to CSV/Excel
- Add dark mode
- More filter options

---

Built with React + Vite for an assignment
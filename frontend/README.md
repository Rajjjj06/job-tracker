# Developer Job Tracker

A modern, full-featured job application tracker built with React, Tailwind CSS, and Shadcn UI.

## Features

- **Authentication**: Email/password and Google OAuth login
- **Dashboard**: Overview with analytics, charts, and statistics
- **Jobs Management**: Add, edit, delete, and track job applications
- **Status Tracking**: Wishlist, Applied, Interview, Offer, Rejected
- **Calendar**: Visual timeline for interviews and follow-ups
- **Notes**: Add detailed notes to each job application
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Fully mobile-friendly interface

## Tech Stack

- **React** (JavaScript)
- **React Router v6** for routing
- **Tailwind CSS** for styling
- **Shadcn UI** for components
- **Recharts** for data visualization
- **React Big Calendar** for calendar view
- **Axios** for API calls
- **Context API** for state management

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

### 3. Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── JobCard.jsx
│   ├── JobForm.jsx
│   ├── Layout.jsx
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── StatusBadge.jsx
│   └── ui/             # Shadcn UI components
├── context/            # React Context providers
│   ├── AuthContext.jsx
│   ├── JobContext.jsx
│   └── ThemeContext.jsx
├── pages/              # Application pages
│   ├── AddJob.jsx
│   ├── Calendar.jsx
│   ├── Dashboard.jsx
│   ├── JobDetails.jsx
│   ├── Jobs.jsx
│   ├── Login.jsx
│   ├── NotFound.jsx
│   ├── Profile.jsx
│   └── Signup.jsx
├── router/             # Routing configuration
│   └── ProtectedRoute.jsx
├── utils/              # Utility functions
│   └── axios.js
├── App.jsx             # Main app component
└── main.jsx           # Entry point
```

## Features Overview

### Dashboard
- Total applications count
- Interviews scheduled
- Offers received
- Rejections count
- Pie chart showing application status distribution
- Bar chart showing monthly application trends
- Recent applications list

### Jobs List
- Search by company or role
- Filter by status
- Card-based or table view
- Quick view and external links

### Add/Edit Job
- Company name
- Role/position
- Job URL
- Application date
- Status (Wishlist, Applied, Interview, Offer, Rejected)
- Salary range
- Notes

### Job Details
- Full job information
- Update status
- Add/edit/delete notes
- Edit or delete job
- View application timeline

### Calendar
- Visual calendar with all interviews
- Follow-up reminders
- Event details modal

### Profile
- User information
- Logout functionality
- Export data (placeholder)

## Authentication

The app includes authentication functionality:
- Email/password signup and login
- Google OAuth integration
- Protected routes
- Session management

Note: Authentication implementation needs to be completed with your preferred backend service.

## License

MIT

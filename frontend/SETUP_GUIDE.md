# Quick Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```

3. **Access the application**

   Open http://localhost:5173 in your browser

## Features Checklist

✅ **Pages**
- Login page with email/password and Google OAuth
- Signup page
- Dashboard with analytics and charts
- Jobs list with search and filters
- Add job form
- Job details page with notes
- Calendar view
- Profile page
- 404 Not Found page

✅ **Components**
- Persistent sidebar with mobile responsiveness
- Top navbar with theme toggle
- Job cards
- Status badges with colors
- Reusable job form
- All Shadcn UI components integrated

✅ **Functionality**
- Authentication (needs backend implementation)
- Protected routes
- CRUD operations for jobs
- Notes system for each job
- Status tracking (Wishlist, Applied, Interview, Offer, Rejected)
- Calendar integration
- Dark/Light theme toggle
- Mobile-responsive design
- Charts and analytics (Recharts)

✅ **State Management**
- Auth Context for authentication
- Job Context for job data
- Theme Context for dark/light mode

✅ **Styling**
- Tailwind CSS throughout
- Shadcn UI components
- Clean, modern design
- Responsive breakpoints
- Color-coded status badges

## Default User Flow

1. User visits the app → Redirected to login
2. User signs up or logs in
3. Redirected to Dashboard
4. Dashboard shows overview stats and charts
5. User can navigate to:
   - Jobs: View all applications
   - Add Job: Create new application
   - Job Details: View/edit specific job
   - Calendar: See interviews and reminders
   - Profile: View account info and logout

## Status Colors

- **Wishlist**: Gray
- **Applied**: Blue
- **Interview**: Yellow
- **Offer**: Green
- **Rejected**: Red

## Tips

- The sidebar collapses on mobile with a hamburger menu
- All forms have proper validation
- Charts automatically update based on job data
- Calendar shows interview-status jobs automatically
- Dark mode is persistent across sessions

## Troubleshooting

**Build errors?**
- Make sure all dependencies are installed: `npm install`

**Can't login?**
- Authentication needs to be implemented with your preferred backend service

**Calendar not showing events?**
- Calendar displays jobs with "interview" status automatically

## Next Steps

To use this app in production:
1. Implement your authentication backend
2. Implement your database/API backend
3. Build the app: `npm run build`
4. Deploy the `dist` folder to your hosting provider

Enjoy tracking your job applications!

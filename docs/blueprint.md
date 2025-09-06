# **App Name**: Drishti Command

## Core Features:

- User Authentication and Role Management: Secure user authentication with Firebase (Email/Password, Google Sign-in). Stores user roles ('Admin', 'User') and contact info in Firestore.
- Incident Reporting: Allows users to report incidents with text, image, and video uploads. Stores reports with user ID, media URLs, and timestamps.
- Incident Status Tracking: Enables users to view the status of their submitted reports and receive notifications on updates.
- Admin Incident Dashboard: Provides a real-time dashboard displaying live incidents from Firestore on a visual map.
- Automated Dispatch: Allows admins to trigger dispatch, automatically notifying the nearest relevant emergency service.
- Gemini-Powered Incident Analysis: Utilizes the Gemini API tool to summarize incident details, detect anomalies in uploaded media (fire, smoke, panic), and analyze potential bottlenecks, providing AI insights for the command center.
- Real-Time Notifications: Leverages Firebase Cloud Messaging (FCM) to send alerts to responders and notify users about report statuses.

## Style Guidelines:

- Primary color: Deep Indigo (#3F51B5) to convey trust and authority.
- Background color: Light Gray (#F5F5F5) for a clean, modern interface.
- Accent color: Amber (#FFC107) to highlight important actions and alerts.
- Body and headline font: 'Inter' (sans-serif) for a modern, readable, and neutral look.
- Use Material Design icons for consistency and clarity.
- Implement a responsive layout using Material UI or TailwindCSS for optimal viewing on various devices.
- Incorporate subtle animations for transitions and feedback to enhance user experience.
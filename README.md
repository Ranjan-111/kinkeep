# KinKeep - Elderly Care Coordination

## The Problem
Imagine three siblings living in different cities. One parent is back home and needs medicine daily. Currently, the siblings have to call each other constantly: "Did Mom take her pills?" "What did the doctor say?" The information is scattered, stressful, and easy to forget. Fragmented care inevitably leads to medical errors and burnout.

## The Solution
**KinKeep** resolves this through a real-time, shared family dashboard. It centralized log mechanisms means that when a local caregiver records a blood pressure reading or updates medication adherence, every family member's interface updates instantly across the globe. No more frantic calls. Just a synchronized, actionable care plan.

## Features
- **Real-time Health Logs**: Monitor metrics remotely securely.
- **Medication Checklist**: Verify pill consumptions and track history visually with dynamic progress calculations.
- **Digital Vault**: Encrypt and store critical documents such as insurance cards or prescriptions physically within the application structure.
- **Micro-Animations & Notifications**: Rich visuals and toast notifications elevate the UX significantly to reduce stress when logging.

## Tech Stack
- **Framework:** React 18 / Vite
- **Styling:** Tailwind CSS v4, Lucide React
- **Cloud Backend:** Firebase (Authentication, Cloud Firestore, Cloud Storage)
- **Routing:** React Router v6
- **Architecture:** Protected Routing, Lifting State Up, Custom Reusable Hooks.

## Folder Structure
We separated concerns meticulously to maintain code clarity:
- `/src/components`: Presentational elements and layout blocks (e.g., `DocumentVault`, `HealthLogs`).
- `/src/pages`: Higher-level routing mounts combining modules into coherent views (e.g., `Dashboard`, `Profile`).
- `/src/hooks`: Holds logic abstractions (`useFirestore.js`), ensuring components never ping the database arbitrarily.
- `/src/context`: React Context Providers managing global application state (`AuthContext.js`).
- `/src/services`: Singleton SDK initializations ensuring single-connection pipelines (`firebase.js`).

## Getting Started
To get this application running locally:
1. Ensure Node.js is installed.
2. Clone this repository and run `npm install`.
3. Provide your own Firebase keys inside `src/services/firebase.js`.
4. Run `npm run dev`.

# JobTrack – Job Application Tracker

A full-stack MERN application designed to help users manage, organize, and track their job applications in one place.

## Overview

JobTrack helps users maintain job application records, monitor application progress, and analyze their job search activities through an interactive dashboard.

## Features

- **Dashboard:** View application statistics and status summaries.
- **Add Application:** Store company, job role, location, applied date, job URL, description, and notes.
- **View Applications:** Access all saved job application records.
- **Edit Application:** Update existing application details.
- **Delete Application:** Remove application records.
- **Search:** Find applications easily.
- **Status Filter:** Filter applications by their current status.
- **Analytics:** Monitor job application progress.
- **Settings:** Manage application preferences.
- **Dark Mode:** Switch between light and dark themes.
- **Form Validation:** Validate application details before submission.
- **MongoDB Integration:** Persist application records in the database.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Frontend build tool |
| JavaScript | Application logic |
| CSS | User interface styling |
| Node.js | Backend runtime |
| Express.js | Backend API |
| MongoDB | Database |
| Mongoose | Database modelling |
| Git & GitHub | Version control |
| Code0 | Code review assistance |

## Project Structure

```text
JobTrack-MERN/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB

### 1. Clone the Repository

```bash
git clone https://github.com/sravanthigunji/JobTrack-MERN.git
cd JobTrack-MERN
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

Open another terminal from the project root:

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string. Never upload `.env` or database credentials to GitHub.

### 5. Start the Backend

From the project root:

```bash
cd server
npm start
```

### 6. Start the Frontend

Open another terminal from the project root:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Production Build

Run the following command inside the `client` directory:

```bash
npm run build
```

The production files will be generated in `client/dist`.

**Build Verification:** The frontend production build completed successfully.

## Testing

The following workflows were manually checked during development:

- Adding job applications.
- Viewing saved applications.
- Editing application details.
- Deleting application records.
- Searching and filtering applications.
- Viewing dashboard statistics.
- Updating settings.
- Switching dark mode.
- Running the production build.

## Code0 Usage

Code0 was used during development to review the source code and identify potential improvements.

The review highlighted areas such as:

- Input validation.
- Error handling.
- Duplicate application checks.
- React state management.
- Delete action handling.
- API response handling.

Selected suggestions were reviewed, implemented, and checked during development.

## Known Limitations

- User authentication is not implemented.
- Automated test cases are not configured.
- A valid MongoDB connection is required to run the backend.

## Author

**Gunji Sravanthi**
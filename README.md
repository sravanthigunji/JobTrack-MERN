# JobTrack – Job Application Tracker

A full-stack MERN application designed to help users manage, organize, and track their job applications in one place.

## 1. Project Overview

JobTrack is a job application tracking system developed using the MERN stack. It helps users maintain job application records, monitor application progress, and analyze their job search activities through an interactive dashboard.

The application provides a centralized platform to add, view, update, search, filter, and manage job applications.

## 2. Features and Functionality

- **Dashboard:** Displays total applications and status-wise statistics.
- **Add Application:** Stores company name, job role, location, applied date, job URL, description, and notes.
- **View Applications:** Displays saved job application records.
- **Edit Application:** Allows users to update existing application details.
- **Delete Application:** Removes unwanted application records.
- **Search:** Finds applications using company name or job role.
- **Status Filter:** Filters applications based on their current status.
- **Analytics:** Provides a visual overview of application progress.
- **Settings:** Provides application preferences.
- **Dark Mode:** Allows users to switch between light and dark themes.
- **Form Validation:** Validates application details before submission.
- **Database Integration:** Stores application records in MongoDB.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development and build tool |
| JavaScript | Application logic |
| CSS | User interface styling |
| Node.js | Backend runtime |
| Express.js | Backend API development |
| MongoDB | Database |
| Mongoose | Database modelling |
| Git | Version control |
| GitHub | Source code hosting |
| Code0 | AI-assisted code review |

## 4. Project Architecture

JobTrack follows a client-server architecture.

- **Frontend:** React provides the user interface and handles user interactions.
- **Backend:** Node.js and Express.js handle API requests and application logic.
- **Database:** MongoDB stores job application information.
- **Mongoose:** Connects the backend application with MongoDB and manages application data models.

### Application Workflow

```text
          User
           |
           v
     React Frontend
           |
           v
      API Requests
           |
           v
   Node.js + Express
           |
           v
      Mongoose
           |
           v
       MongoDB
           |
           v
   API Response
           |
           v
    React Frontend
```

## 5. Project Structure

```text
JobTrack-MERN/
│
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
├── screenshots/
│   ├── dashboard.png
│   ├── analytics.png
│   ├── applications.png
│   ├── add-application.png
│   ├── edit-application.png
│   └── settings.png
│
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB

### Step 1: Clone the Repository

```bash
git clone https://github.com/sravanthigunji/JobTrack-MERN.git
cd JobTrack-MERN
```

### Step 2: Install Frontend Dependencies

```bash
cd client
npm install
```

### Step 3: Install Backend Dependencies

Open another terminal from the project root:

```bash
cd server
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

**Note:** Never upload `.env` files or database credentials to GitHub.

### Step 5: Start the Backend

From the project root, open a terminal and run:

```bash
cd server
npm start
```

### Step 6: Start the Frontend

Open another terminal from the project root and run:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 7. Screenshots

The following screenshots demonstrate the main application interfaces.

### Dashboard

![Dashboard](Screenshots/Screenshot%202027-01-01%20194202.png)

### Application Analytics

![Application Management](Screenshots/Screenshot%202027-01-01%20194224.png)

### Recent Applications

![Application List](Screenshots/Screenshot%202027-01-01%20194235.png)

### Add Application

![Add Application](Screenshots/Screenshot%202027-01-01%20194244.png)

### Edit Application

![Edit Application](Screenshots/Screenshot%202027-01-01%20195347.png)

### Settings

![Add Application](Screenshots/Screenshot%202027-01-01%20194244.png)

## 8. Testing and Validation

The following workflows were manually checked during development:

- Adding new job applications.
- Viewing saved application records.
- Editing application details.
- Searching applications.
- Filtering applications by status.
- Viewing dashboard statistics and analytics.
- Checking application settings.
- Switching between light and dark modes.
- Checking frontend production build.

### Production Build

The frontend production build was verified successfully using:

```bash
npm run build
```

The generated production files are available in:

```text
client/dist/
```

## 9. AI Development Experience – Code0 Usage

Code0, a VS Code extension, was used to assist with source code review during development.

The review helped identify potential improvements in the following areas:

- Input validation and handling invalid data.
- Backend API error handling.
- Duplicate application checks.
- React state management.
- Preventing repeated delete actions.
- Handling API responses in the frontend.

Selected suggestions were reviewed before implementation. Changes were independently checked by running the application and testing relevant workflows.

### Code0 Review and Verification

| Area reviewed | Verification approach |
|---|---|
| Backend validation | Reviewed validation logic and checked application input handling. |
| Error handling | Reviewed API error responses and backend behaviour. |
| React state management | Checked application updates after editing records. |
| Delete handling | Checked application behaviour during delete operations. |

## 10. Known Limitations

- User authentication is not implemented.
- Automated test cases are not configured.
- A valid MongoDB connection is required to run the backend.
- The application is intended for individual job application tracking.

## 11. Future Enhancements

- User registration and login.
- Application reminders and notifications.
- Advanced analytics and reporting.
- Exporting application records.
- Cloud deployment.

## 12. Author

**Gunji Sravanthi**

GitHub: https://github.com/sravanthigunji/JobTrack-MERN
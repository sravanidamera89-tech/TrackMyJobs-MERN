# TrackMyJobs – Job Application Tracker

A MERN stack application that helps job seekers record applications and track their progress through Applied, Interview, Offer and Rejected stages.

## Features
- Create, view, edit and delete job applications (CRUD).
- Search applications by company or role.
- Filter by application status.
- Dashboard counts for total applications, applied, interviews and offers.
- Store company, role, location, job type, date, job URL and notes.
- Server-side validation and clear API error responses.

## Technology
- MongoDB + Mongoose
- Express.js and Node.js
- React.js with Vite
- Lucide React icons
- CSS

## Architecture
```text
job-application-tracker/
├── client/                 # React frontend
│   └── src/
│       ├── App.jsx
│       ├── api.js           # API requests
│       └── styles.css
└── server/                 # Express backend
    └── src/
        ├── controllers/     # CRUD logic
        ├── models/          # Mongoose schema
        ├── routes/          # API routes
        └── server.js
```

## Requirements
- Node.js 18 or newer
- npm
- MongoDB local installation or MongoDB Atlas database

## Setup
1. Clone this repository.
2. In the project root, install the root helper dependency:
   ```bash
   npm install
   ```
3. Install the backend and frontend dependencies:
   ```bash
   npm run install-all
   ```
4. Copy `server/.env.example` to `server/.env` and update `MONGO_URI`.
   Example local URI:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/job_tracker
   CLIENT_URL=http://localhost:5173
   ```
5. Start MongoDB if using a local database.
6. Start both applications from the project root:
   ```bash
   npm run dev
   ```
7. Open `http://localhost:5173`.

The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications` | List applications; optional `search` and `status` query parameters |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/health` | API health check |

Example POST body:
```json
{
  "company": "Frigga Cloud",
  "role": "Software Developer Intern",
  "location": "Hyderabad",
  "jobType": "Internship",
  "status": "Applied",
  "appliedDate": "2026-12-17",
  "jobUrl": "https://example.com/job",
  "notes": "Completed technical assignment"
}
```

## Testing checklist
- [ ] Health endpoint returns success.
- [ ] Add an application with company and role.
- [ ] Try submitting without company or role; API should return HTTP 400.
- [ ] Refresh and confirm the record remains in MongoDB.
- [ ] Search by company and role.
- [ ] Filter by each status.
- [ ] Edit a record and verify updated values.
- [ ] Delete a record and verify it is removed.
- [ ] Stop MongoDB and confirm the backend reports a connection failure.

## Code0 development notes
The assessment asks for 3–5 genuine Code0-assisted activities. Fill this section only after performing the activities yourself. Do not claim prompts or outcomes that did not happen.

## Code0 development notes

| Activity | Prompt/task given to Code0 | What I independently checked | Final outcome |
|---|---|---|---|
| 1. Project Architecture Analysis | Analysed the complete TrackMyJobs MERN project, including architecture, frontend, backend, APIs, database and data flow. | Started the application using `npm run dev`, opened the localhost link and verified that the application loads. | Understood the overall MERN architecture, CRUD operations, API communication and project limitations. |
|  2. Frontend Code Review | Reviewed the React frontend, including folder structure, components, state management, form handling, CRUD operations, search, filters and CSS. | Reviewed the frontend in the browser and checked the application interface. Also ran `npm run build --prefix client` successfully. | Understood the React component structure, state management, API integration, form workflows and frontend improvement areas. |
| 3. Backend Code Review | Reviewed the Express.js backend, including server configuration, routes, controllers, MongoDB connection, Mongoose schema, REST API endpoints and error handling. | Opened `http://localhost:5000/api/health` and verified the successful API response. Reviewed the backend folder structure and API implementation. | Understood the backend startup process, route-to-controller flow, CRUD operations, database connectivity, validation and potential security improvements. |
| 4. Bug Identification and Code Review | Asked Code0 to analyse the complete MERN project and identify bugs, validation issues, API errors, security concerns, performance problems and possible improvements. | Reviewed the identified source-code locations and compared the findings with the actual frontend and backend implementation. | Identified issues such as missing authentication, incorrect validation error responses, invalid MongoDB ID handling, dashboard statistics affected by filters, repeated search requests and missing loading states. Documented possible solutions and priorities. |
| 5. Testing and Validation Review | Asked Code0 to review the project’s testing infrastructure, API endpoints, CRUD workflows, validation, error handling and possible edge cases, and prepare a manual testing plan. | Independently ran `npm run build --prefix client` successfully, started the application using `npm run dev` and verified that the API health endpoint works. | Identified the required manual test cases, confirmed that no automated testing framework or test files are currently available, and documented areas that need further testing. |

## Screenshots / demo
Add screenshots of the running application here, for example:
## Screenshots

# Dashboard
![Dashboard](docs/dashboard.png)

# Add Application
![Add Application](docs/add-application.png)

# Search and Filter
![Search and Filter](docs/search-filter.png)

## Known limitations
- Authentication and multi-user accounts are not included.
- This starter version does not include reminders, resume uploads or analytics charts.
- For production deployment, configure secure environment variables, restricted CORS, authentication, rate limiting and stronger URL validation.

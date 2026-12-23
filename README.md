# User Authentication

Frontend and backend project scaffold. Authentication and database integration
are intentionally not implemented yet.

## Setup

Install dependencies in each project:

```sh
cd frontend
npm install
npm run dev
```

In a second terminal:

```sh
cd backend
npm install
npm run dev
```

The backend reads configuration from `backend/.env`. Replace the MongoDB
connection-string placeholder and JWT secret with local development values
before adding database or authentication functionality. Do not commit `.env`.

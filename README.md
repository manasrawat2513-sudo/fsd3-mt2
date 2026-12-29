# Campus Lost and Found Portal

Full-stack React, Node.js, Express, and MongoDB application for reporting and managing lost or found items on campus.

## Project Structure

- `frontend/` - React (Vite) application
- `backend/` - Express REST API and Mongoose models

## Run Locally

### Backend

1. Install MongoDB locally or obtain a MongoDB Atlas connection string.
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `MONGO_URI` to a MongoDB database named `CampusLostFoundDB`.
4. Run:

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:5000`.

The backend environment file must contain:

```env
MONGO_URI=mongodb://127.0.0.1:27017/CampusLostFoundDB
PORT=5000
```

For MongoDB Atlas, replace `MONGO_URI` with the connection string supplied by Atlas. Do not commit `backend/.env`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal. To use a deployed or non-default API, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL`.

## Deployment

- Backend API: https://fsd-mt2.onrender.com
- Frontend: https://fsd-mt2-1.onrender.com
- Repository: https://github.com/manasrawat2513-sudo/fsd3-mt2

The frontend includes a Render-compatible `_redirects` rule so client-side routes such as `/dashboard`, `/report`, and `/browse` work after refresh.

## API

- `POST /api/items` - Create an item report
- `GET /api/items` - List item reports
- `GET /api/items/:id` - Get item details
- `PUT /api/items/:id` - Update item details or status
- `DELETE /api/items/:id` - Delete an item report
- `GET /api/dashboard` - Get report statistics

## Student

Manas Rawat | 2603201000015

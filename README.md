# HealthConnect MVP

This repository now contains a production-style MVP split into:

- `backend` (Node.js + Express + MongoDB)
- `frontend` (React + Vite)

## Backend setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Required environment variables (`backend/.env`)

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@<cluster>/<db>
JWT_SECRET=replace-with-strong-secret
JWT_EXPIRES_IN=7d
```

### Backend APIs

- `POST /auth/register`
- `POST /auth/login`
- `GET /hospitals`
- `GET /hospitals/nearby?lng=&lat=`
- `GET /hospitals/:id`
- `GET /doctors?hospitalId=`
- `POST /reviews` (Bearer token)
- `GET /reviews?hospitalId=`
- `POST /appointments` (Bearer token)
- `GET /appointments/me` (Bearer token)

### Seed doctors

```bash
cd backend
npm run seed:doctors
```

## Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Set API base URL if needed:

```bash
VITE_API_BASE_URL=http://localhost:5000
```

## MVP feature flow implemented

1. Auth (register/login with JWT)
2. Doctors model + doctor seed + doctors API
3. Reviews (protected create + list)
4. Appointments (protected create + current user list)
5. React UI (Login, Hospitals, HospitalDetail, Leaflet map, reviews, appointment booking)

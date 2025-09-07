# OralVis Healthcare - Frontend

Stack: React (Vite), Tailwind CSS, React Router v6, Axios (withCredentials), Fabric.js.

## Setup
1) Copy `.env.example` to `.env` and set:
   - `VITE_API_BASE_URL=http://localhost:5000`
2) Install and run:
   - `npm install`
   - `npm run dev`

The backend must allow CORS with `credentials: true` and include the frontend origin in the allowlist; Axios is preconfigured with `withCredentials: true` to send/receive httpOnly cookies for JWT sessions.

## Routes
- `/login` – Sign in and receive session cookie
- `/register` – Create patient/admin account
- `/patient/upload` – Patient photo upload form
- `/patient/submissions` – Patient list + report download
- `/admin` – Admin dashboard (all submissions)
- `/admin/submissions/:id` – Admin view with annotation + PDF

## Annotation
- Tools: Select, Freehand, Rectangle, Circle, Arrow
- Exports both `canvas.toJSON()` (annotation data) and `canvas.toDataURL()` (flattened PNG) to the backend.

## Build
- `npm run build`
- `npm run preview`


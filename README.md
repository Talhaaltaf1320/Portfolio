# Talha Altaf - Full Stack Portfolio

Production-ready full-stack developer portfolio for **Talha Altaf** with:

- React + Tailwind + Framer Motion frontend
- Node.js + Express + MongoDB backend
- JWT-secured admin dashboard
- Dynamic project management + contact submissions
- Dark/light mode with premium glassmorphism UI

## Project Structure

```txt
Portfolio/
  frontend/
    public/
    src/
      components/
      context/
      data/
      pages/
      services/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      utils/
```

## 1) Installation

### Clone and open project

```bash
git clone <your-repo-url>
cd Portfolio
```

### Install frontend dependencies

```bash
cd frontend
npm install
```

### Install backend dependencies

```bash
cd ../backend
npm install
```

## 2) Environment Variables

### Backend `.env`

Create `backend/.env` from `backend/.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/talha_portfolio
JWT_SECRET=replace_with_strong_secret
ADMIN_EMAIL=admin@talha.dev
ADMIN_PASSWORD=change_me_securely
CLIENT_URL=http://localhost:5173
```

### Frontend `.env`

Create `frontend/.env` from `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

## 3) Run Locally

### Start backend

```bash
cd backend
npm run dev
```

### Seed admin user (first time only)

```bash
cd backend
npm run seed:admin
```

### Start frontend

```bash
cd frontend
npm run dev
```

Open frontend at `http://localhost:5173`.

## 4) API Overview

- `POST /api/auth/login` - admin login
- `GET /api/projects/public` - public projects
- `GET /api/projects` - admin projects (protected)
- `POST /api/projects` - add project (protected)
- `PUT /api/projects/:id` - update project (protected)
- `DELETE /api/projects/:id` - delete project (protected)
- `POST /api/contacts` - submit contact form
- `GET /api/contacts` - view contacts (protected)
- `GET /api/content` - read portfolio content
- `PUT /api/content/:key` - update content (protected)

## 5) Deployment Guide

## Frontend (Vercel or Netlify)

1. Import `frontend` directory as project.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Add env var:
   - `VITE_API_URL=https://<your-backend-domain>/api`

## Backend (Render or Railway)

1. Create Web Service from `backend`.
2. Start command: `npm start`
3. Add environment variables from `backend/.env.example`.
4. Set `CLIENT_URL` to your deployed frontend URL.

## MongoDB Atlas

1. Create cluster and database user.
2. Add IP access (`0.0.0.0/0` for initial testing).
3. Copy connection URI into `MONGODB_URI`.

## 6) Recruiter-Focused Features Included

- Animated hero with typing effect
- Rich animated background with cursor-based parallax glow layers
- Professional About / Skills / Projects / Certifications / Resume / Contact sections
- Framer Motion scroll animations and stronger 3D hover card interactions
- Responsive navbar with mobile menu
- Dark/light mode with smooth transitions
- Contact form with backend storage and validation
- JWT-based admin login
- Admin dashboard for project CRUD + contact review + advanced section-wise content editor
- SEO-ready metadata (Open Graph + Twitter cards) with `robots.txt` and `sitemap.xml`

## 7) Important Notes

- Replace placeholder social links in `frontend/src/components/common/SocialLinks.jsx`.
- Replace `frontend/public/resume.txt` with your real CV/PDF.
- Update `frontend/index.html` domain URLs (`talha-portfolio.dev`) to your real deployed domain.
- Add real projects through admin dashboard after seeding admin and logging in.

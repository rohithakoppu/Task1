# Koppu Rohitha — Premium Portfolio Website

A complete full-stack portfolio website for **Koppu Rohitha** — CSE Student, AI Enthusiast & Full Stack Developer.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion |
| Backend | Node.js + Express.js + REST API |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT Authentication |
| Deploy | Vercel (Frontend) + Render (Backend) |

---

## Project Structure

```
portfolio1/
├── frontend/          # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/     # Navbar, Footer, Layout
│   │   │   ├── home/       # Hero, Skills, Projects, Contact sections
│   │   │   └── admin/      # Admin Sidebar, Layout
│   │   ├── pages/
│   │   │   ├── Home, About, Skills, Projects, Resume, Certifications, Contact
│   │   │   └── admin/      # Dashboard, Projects, Skills, Certs, Messages, Profile
│   │   ├── context/        # AuthContext
│   │   ├── lib/            # API client, utils
│   │   └── types/          # TypeScript interfaces
│   └── package.json
└── backend/           # Node.js + Express
    ├── src/
    │   ├── controllers/    # Auth, Projects, Skills, Certs, Messages, User
    │   ├── models/         # User, Project, Skill, Certification, Message, SocialLink
    │   ├── routes/         # All API routes
    │   ├── middleware/      # Auth (JWT), Error handler
    │   └── utils/          # Seed script
    └── package.json
```

---

## Quick Start

### Step 1 — Clone & Install

```bash
# Install backend dependencies
cd portfolio1/backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 2 — Configure Environment Variables

**Backend** — Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/portfolio
JWT_SECRET=your_super_secret_key_at_least_32_chars
JWT_EXPIRE=7d
ADMIN_EMAIL=rohithakoppu2007@gmail.com
ADMIN_PASSWORD=Admin@123
CLIENT_URL=http://localhost:5173
```

**Frontend** — Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3 — MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free cluster
3. Create a database user
4. Whitelist your IP (or 0.0.0.0/0 for all)
5. Get the connection string and paste into `MONGODB_URI`

### Step 4 — Seed the Database

```bash
cd backend
npm run seed
```

This creates:
- Admin account (email: `rohithakoppu2007@gmail.com`, password: `Admin@123`)
- 19 sample skills
- 6 sample projects
- 5 social links

### Step 5 — Run Development Servers

```bash
# Terminal 1 — Backend (port 5000)
cd backend
npm run dev

# Terminal 2 — Frontend (port 5173)
cd frontend
npm run dev
```

Open: `http://localhost:5173`

Admin panel: `http://localhost:5173/admin/login`

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home with Hero, Skills, Projects, Contact preview |
| `/about` | About, education timeline, personality traits |
| `/skills` | All skills with progress bars, AI tools |
| `/projects` | Filterable project grid with modal |
| `/resume` | Resume viewer with download |
| `/certifications` | Certificates grid with filter |
| `/contact` | Contact form + social links |
| `/admin/login` | Secure admin login |
| `/admin/dashboard` | Admin analytics overview |
| `/admin/projects` | Add/Edit/Delete projects |
| `/admin/skills` | Add/Edit/Delete skills |
| `/admin/certifications` | Add/Edit/Delete certifications |
| `/admin/messages` | View and manage contact messages |
| `/admin/profile` | Update profile, password |

---

## API Endpoints

```
POST   /api/auth/setup          Create first admin
POST   /api/auth/login          Admin login
GET    /api/auth/me             Get current user

GET    /api/projects            Get all projects (public)
GET    /api/projects/featured   Get featured projects (public)
POST   /api/projects            Create project (admin)
PUT    /api/projects/:id        Update project (admin)
DELETE /api/projects/:id        Delete project (admin)

GET    /api/skills              Get all skills (public)
POST   /api/skills              Add skill (admin)
POST   /api/skills/bulk         Bulk add skills (admin)
PUT    /api/skills/:id          Update skill (admin)
DELETE /api/skills/:id          Delete skill (admin)

GET    /api/certifications      Get certifications (public)
POST   /api/certifications      Add cert (admin)
PUT    /api/certifications/:id  Update cert (admin)
DELETE /api/certifications/:id  Delete cert (admin)

POST   /api/messages            Send message (public)
GET    /api/messages            Get messages (admin)
PATCH  /api/messages/:id/read   Mark as read (admin)
DELETE /api/messages/:id        Delete message (admin)

GET    /api/user/profile        Get admin profile (public)
PUT    /api/user/profile        Update profile (admin)
PUT    /api/user/password       Change password (admin)
```

---

## Deployment

### Frontend → Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import the `frontend/` folder
4. Set environment variables:
   - `VITE_API_URL` = `https://your-backend.onrender.com/api`
5. Deploy!

### Backend → Render

1. Go to [render.com](https://render.com)
2. Create a new Web Service
3. Connect your GitHub repo
4. Set root directory: `backend`
5. Build command: `npm install`
6. Start command: `npm start`
7. Add environment variables (see `.env.example`)
8. Deploy!

### After Deployment

Run the setup endpoint once to create admin:
```bash
curl -X POST https://your-backend.onrender.com/api/auth/setup
```

Or use the seed script with production `MONGODB_URI`.

---

## Adding Your Projects (Admin Dashboard)

1. Go to `/admin/login` and sign in
2. Click **Projects** → **Add Project**
3. Fill in:
   - Project title and description
   - Technologies used (comma-separated)
   - GitHub link & Live demo link
   - Thumbnail image URL (upload to Cloudinary or Imgur)
   - Category and tags
   - Toggle featured on/off
4. Click **Add Project** — appears instantly on portfolio!

---

## Design System

| Token | Value |
|-------|-------|
| Background | `#0A0B14` (deep navy) |
| Surface | `#111827` |
| Primary | `#8B5CF6` (violet) |
| Secondary | `#EC4899` (pink) |
| Accent | `#60A5FA` (blue) |
| Font | Inter + Plus Jakarta Sans |
| Cards | Glassmorphism + blur |

---

## Developer

**Koppu Rohitha**
- Email: rohithakoppu2007@gmail.com
- Location: Nandigama, Andhra Pradesh, India
- CGPA: 9.2
- B.Tech CSE (2nd Year)

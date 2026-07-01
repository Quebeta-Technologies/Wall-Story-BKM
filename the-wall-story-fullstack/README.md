# The Wall Story — Full-Stack App

A luxury interiors studio website with a React frontend and Node.js/Express/MongoDB backend.

---

## Project Structure

```
the-wall-story/
├── frontend/                   ← React app (Create React App)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/         ← One file per UI section
│   │   │   ├── CustomCursor.jsx
│   │   │   ├── Preloader.jsx
│   │   │   ├── Nav.jsx
│   │   │   ├── ScrollHero.jsx
│   │   │   ├── Marquee.jsx
│   │   │   ├── Philosophy.jsx
│   │   │   ├── Services.jsx    ← fetches from GET /api/services
│   │   │   ├── Portfolio.jsx   ← fetches from GET /api/portfolio
│   │   │   ├── Stats.jsx       ← fetches from GET /api/stats
│   │   │   ├── Process.jsx
│   │   │   ├── Testimonial.jsx
│   │   │   ├── CTA.jsx         ← posts to POST /api/contact
│   │   │   └── Footer.jsx
│   │   ├── hooks/
│   │   │   └── useReveal.js    ← IntersectionObserver scroll reveal
│   │   ├── services/
│   │   │   └── api.js          ← Axios instance + all API calls
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── index.js
│   ├── .env
│   └── package.json
│
├── backend/                    ← Express REST API
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js           ← Mongoose connection
│   │   ├── models/
│   │   │   ├── Service.js
│   │   │   ├── Portfolio.js
│   │   │   └── Contact.js
│   │   ├── controllers/
│   │   │   ├── servicesController.js
│   │   │   ├── portfolioController.js
│   │   │   ├── statsController.js
│   │   │   └── contactController.js
│   │   ├── routes/
│   │   │   ├── services.js
│   │   │   ├── portfolio.js
│   │   │   ├── stats.js
│   │   │   └── contact.js
│   │   ├── middleware/
│   │   │   ├── rateLimiter.js
│   │   │   └── errorHandler.js
│   │   └── server.js           ← Express entry point
│   ├── .env
│   ├── .env.example
│   └── package.json
│
├── package.json                ← Root scripts (concurrently)
├── .gitignore
└── README.md
```

---

## API Endpoints

| Method | Endpoint              | Description                      |
|--------|-----------------------|----------------------------------|
| GET    | /api/services         | List all services                |
| POST   | /api/services         | Create a service (admin)         |
| PUT    | /api/services/:id     | Update a service (admin)         |
| DELETE | /api/services/:id     | Delete a service (admin)         |
| GET    | /api/portfolio        | List all portfolio items         |
| POST   | /api/portfolio        | Add portfolio item (admin)       |
| PUT    | /api/portfolio/:id    | Update portfolio item (admin)    |
| DELETE | /api/portfolio/:id    | Delete portfolio item (admin)    |
| GET    | /api/stats            | Studio stats (static)            |
| POST   | /api/contact          | Submit consultation inquiry      |
| GET    | /api/contact          | List all inquiries (admin)       |
| PATCH  | /api/contact/:id      | Update inquiry status (admin)    |
| GET    | /api/health           | Health check                     |

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Install all dependencies
```bash
npm run install:all
```

### 2. Configure environment variables

**backend/.env**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/thewallstory
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your_app_password
MAIL_TO=studio@thewallstory.in
ALLOWED_ORIGINS=http://localhost:3000
```

**frontend/.env**
```
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Run both servers together
```bash
npm run dev
```
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

Or run separately:
```bash
npm run start:backend
npm run start:frontend
```

---

## Adding a Video

Open `frontend/src/components/ScrollHero.jsx` and set the `src` on the `<video>` tag:
```jsx
<video src="/your-video.mp4" muted playsInline preload="auto" />
```
Place the file in `frontend/public/`.

**Recommended specs:** MP4, H.264, 1080p, 8–15 seconds, silent.

---

## Database Seeding

Services and Portfolio data auto-seed from the controllers on first request when the collections are empty. No manual step needed.

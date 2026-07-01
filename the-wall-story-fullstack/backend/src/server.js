require('dotenv').config();
const express    = require('express');
const cors       = require('cors');
const connectDB  = require('./config/db');
const { apiLimiter, contactLimiter } = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');

// ─── Routes ─────────────────────────────────────────────────
const servicesRouter  = require('./routes/services');
const portfolioRouter = require('./routes/portfolio');
const statsRouter     = require('./routes/stats');
const contactRouter   = require('./routes/contact');

// ─── Connect DB ─────────────────────────────────────────────
connectDB();

const app = express();

// ─── Middleware ──────────────────────────────────────────────
app.use(cors({
  origin: (process.env.ALLOWED_ORIGINS || 'http://localhost:3000').split(','),
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ─── Rate Limiting ───────────────────────────────────────────
app.use('/api', apiLimiter);

// ─── API Routes ──────────────────────────────────────────────
app.use('/api/services',  servicesRouter);
app.use('/api/portfolio', portfolioRouter);
app.use('/api/stats',     statsRouter);
app.use('/api/contact',   contactLimiter, contactRouter);

// ─── Health check ────────────────────────────────────────────
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// ─── 404 ─────────────────────────────────────────────────────
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// ─── Error handler ───────────────────────────────────────────
app.use(errorHandler);

// ─── Start ───────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

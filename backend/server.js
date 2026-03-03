const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');

// Route Imports - Matching your filenames exactly
const { errorHandler } = require('./middleware/errorMiddleware');
const userRoutes = require('./routes/userRoutes'); 
const authRoutes = require('./routes/authRoutes');
const progressRoutes = require('./routes/progressRoutes'); // ✅ Fixed Filename

dotenv.config();
const app = express();

// --- 1. MIDDLEWARES (CRITICAL ORDER) ---
const corsOptions = {
  origin: 'http://localhost:5173', 
  credentials: true, 
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions)); 
app.use(express.json()); // ✅ Must be before routes
app.use(cookieParser()); 

// --- 2. ROUTES ---
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/progress', progressRoutes); // ✅ Mounted correctly

app.get('/', (req, res) => {
    res.send("MasterStack API is running perfectly...");
});

// --- 3. ERROR HANDLING ---
app.use(errorHandler);

// --- 4. DATABASE & SERVER ---
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => console.log("❌ DB Connection Error: ", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
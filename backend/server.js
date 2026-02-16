const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const { errorHandler } = require('./middleware/errorMiddleware');
const userRoutes = require('./routes/userRoutes'); // ✅ No double declaration, No import
const authRoutes = require('./routes/authRoutes');
dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/users', userRoutes);

// Basic Route
app.get('/', (req, res) => {
    res.send("MasterStack API is running perfectly...");
});

// Custom Error Handler
app.use(errorHandler);

app.use('/api/auth', authRoutes);

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected via Compass"))
    .catch((err) => console.log("❌ Database Connection Error: ", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
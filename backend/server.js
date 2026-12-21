const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Hackathon = require('./models/Hackathon'); // This imports your fixed file

const app = express();
const PORT = 5000;

// 🔴 TODO: PASTE YOUR MONGODB CONNECTION STRING BELOW 🔴
// Replace <password> with your real database password!
const MONGO_URI = 'mongodb+srv://nadeemahmed4845_db_user:hack123@cluster0.m3c2evz.mongodb.net/?appName=Cluster0'; 

// --- 1. Connect to Database ---
mongoose.connect(MONGO_URI)
.then(async () => {
    console.log('✅ Connected to MongoDB Atlas successfully!');
    
    // --- AUTO-INSERT DATA (Only runs if database is empty) ---
    const count = await Hackathon.countDocuments();
    if (count === 0) {
        const initialData = [
            { title: "Smart India Hackathon", organizer: "Govt. of India", dates: "Yearly", mode: "In-Person", eligibility: "Students Only", description: "National-level hackathon.", link: "https://www.sih.gov.in/" },
            { title: "Bengaluru Hackathon", organizer: "Great Indian Hackathon", dates: "TBA", mode: "In-Person", eligibility: "Open to All", description: "Multi-campus event.", link: "https://www.thegreatindianhackathon.com/" },
            { title: "Goldman Sachs Hackathon", organizer: "Goldman Sachs", dates: "TBA", mode: "Online", eligibility: "Students Only", description: "Student program.", link: "https://www.goldmansachs.com/" },
            { title: "DSCI Cybersecurity", organizer: "DSCI", dates: "TBA", mode: "Hybrid", eligibility: "Open to All", description: "Cybersecurity challenge.", link: "https://www.dsci.in/" }
        ];
        await Hackathon.insertMany(initialData);
        console.log("🎉 Initial hackathons added to database!");
    }
})
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- ROUTES ---
app.get('/api/hackathons', async (req, res) => {
    try {
        const hackathons = await Hackathon.find();
        res.json(hackathons);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});
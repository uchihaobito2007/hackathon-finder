const mongoose = require('mongoose');

const hackathonSchema = new mongoose.Schema({
    title: { type: String, required: true },
    organizer: { type: String, required: true },
    dates: { type: String, required: true },
    mode: { type: String, required: true },
    eligibility: { type: String, required: true },
    description: { type: String, required: true },
    link: { type: String },
    femaleRequired: { type: Boolean, default: false }
});

module.exports = mongoose.model('Hackathon', hackathonSchema);
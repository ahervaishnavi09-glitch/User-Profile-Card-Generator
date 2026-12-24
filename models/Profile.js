const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 50 },
  bio: { type: String, required: true, trim: true, maxlength: 240 },
  skills: [{ type: String, trim: true, maxlength: 24 }],
  socialLinks: {
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" }
  }
}, { timestamps: true });

module.exports = mongoose.model("Profile", profileSchema);

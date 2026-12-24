require("dotenv").config();

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const Profile = require("./models/Profile");

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory fallback keeps the app usable before MongoDB is configured.
// Add MONGODB_URI to .env to enable persistent database storage.
const memoryProfiles = [];

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: false, limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

function clean(value, maxLength) {
  return String(value || "").trim().replace(/\s+/g, " ").slice(0, maxLength);
}

function validHttpUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.toString() : null;
  } catch {
    return null;
  }
}

function prepareProfile(body) {
  const name = clean(body.name, 50);
  const bio = clean(body.bio, 240);
  const skills = clean(body.skills, 300)
    .split(",")
    .map(skill => clean(skill, 24))
    .filter(Boolean)
    .slice(0, 12);

  const github = validHttpUrl(clean(body.github, 200));
  const linkedin = validHttpUrl(clean(body.linkedin, 200));

  const errors = [];
  if (name.length < 2) errors.push("Name must contain at least 2 characters.");
  if (bio.length < 10) errors.push("Bio must contain at least 10 characters.");
  if (skills.length === 0) errors.push("Add at least one skill, separated by commas.");
  if (github === null) errors.push("Enter a valid GitHub URL starting with http:// or https://.");
  if (linkedin === null) errors.push("Enter a valid LinkedIn URL starting with http:// or https://.");

  return {
    profile: { name, bio, skills, socialLinks: { github: github || "", linkedin: linkedin || "" } },
    errors
  };
}

app.get("/", (req, res) => {
  res.render("form", { errors: [], values: {} });
});

app.post("/create-profile", async (req, res) => {
  const { profile, errors } = prepareProfile(req.body);

  if (errors.length) {
    return res.status(400).render("form", { errors, values: req.body });
  }

  try {
    let savedProfile;
    if (mongoose.connection.readyState === 1) {
      savedProfile = await Profile.create(profile);
    } else {
      savedProfile = { ...profile, _id: `local-${Date.now()}` };
      memoryProfiles.unshift(savedProfile);
    }
    return res.render("profile", { profile: savedProfile, saved: mongoose.connection.readyState === 1 });
  } catch (error) {
    console.error("Profile save error:", error.message);
    return res.status(500).render("error", { message: "We could not save your profile. Please try again." });
  }
});

app.get("/profiles", async (req, res) => {
  try {
    const profiles = mongoose.connection.readyState === 1
      ? await Profile.find().sort({ createdAt: -1 }).limit(50).lean()
      : memoryProfiles;
    res.render("profiles", { profiles });
  } catch (error) {
    console.error(error.message);
    res.status(500).render("error", { message: "Could not load profiles." });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "not-connected" });
});

app.use((req, res) => res.status(404).render("error", { message: "Page not found." }));

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log("MongoDB connected successfully.");
    } catch (error) {
      console.error("MongoDB connection failed:", error.message);
      console.log("Starting in temporary in-memory mode. Configure MONGODB_URI to save profiles permanently.");
    }
  } else {
    console.log("MONGODB_URI not set. Starting in temporary in-memory mode.");
  }

  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}

start();

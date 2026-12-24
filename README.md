# User Profile Card Generator

A responsive form-based web application built with **Node.js, Express, EJS and MongoDB**. Users enter their name, bio, skills and social links to generate a dynamic profile card.

## Features

- Server-side form handling with Express
- Input validation and basic URL validation
- Live profile preview in the browser
- Dynamic EJS profile card rendering
- MongoDB storage using Mongoose
- Saved profiles directory
- Responsive layout for mobile and desktop
- Temporary in-memory mode when MongoDB is not configured

## Requirements

- Node.js 18 or newer
- npm
- MongoDB Atlas account (for permanent database storage)

## Run locally

1. Extract the ZIP and open this folder in VS Code.
2. Open the VS Code terminal in this folder.
3. Install packages:

   ```bash
   npm install
   ```

4. Create a `.env` file by copying `.env.example`.
5. Add your MongoDB connection string to `MONGODB_URI` in `.env`.
   - Create a free cluster in MongoDB Atlas.
   - Create a database user and allow your development IP in Network Access.
   - Copy the Node.js connection string and replace the username/password placeholders.
   - Do not share or upload `.env`.
6. Start the app:

   ```bash
   npm run dev
   ```

7. Open http://localhost:3000

If you have not configured MongoDB yet, the site still runs in temporary in-memory mode. Profiles in that mode are lost when the server restarts and are not permanent database records.

## Routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/` | Show profile form |
| POST | `/create-profile` | Validate, save and render a profile |
| GET | `/profiles` | Show saved profiles |
| GET | `/health` | Check server and database status |

## GitHub upload

1. Create a new public GitHub repository.
2. Upload the project files, but do not upload `node_modules` or `.env`.
3. Ensure `.gitignore` is included.
4. Add the repository URL to your task submission.

## Deployment

Deploy to a Node.js hosting provider such as Render:
1. Push the project to GitHub.
2. Create a new Web Service and connect the repository.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variable `MONGODB_URI` in the hosting dashboard.
6. Deploy and open the generated public URL.

Set MongoDB Atlas Network Access appropriately for your deployment environment. Never put database credentials in source code or public screenshots.

## Suggested task submission

- GitHub Repository: `https://github.com/YOUR-USERNAME/user-profile-card-generator`
- Live Demo: `https://YOUR-APP-URL`

Replace these examples with your actual links after publishing.

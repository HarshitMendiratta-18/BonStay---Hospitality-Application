# BonStay - Hospitality Application

**Live Demo**: [https://bonstaypartialcode21716253875974.vercel.app](https://bonstaypartialcode21716253875974.vercel.app)

BonStay is a modern premium hospitality application that allows users to explore hotels in the city, book a room, reschedule or cancel bookings, and post/read hotel reviews.

This project is a pixel-perfect recreation designed to run both locally and on Vercel.

---

## Folder Structure

```
bonstay-partialcode/
├── api/
│   └── index.js            # Vercel Serverless Function (Express Mock API)
├── public/                 # React static assets (favicons, hotel images)
│   ├── 2.jpg               # Hotel image for Paradise Stay
│   ├── 3.jpg               # Hotel image for Hill Palace
│   ├── 4.jpg               # Hotel image for Monsoon Stay
│   ├── 5.jpg               # Hotel image for Galaxy Paradise
│   └── index.html          # Main HTML entry
├── src/
│   ├── components/
│   │   ├── Addreview.js    # Add Review page
│   │   ├── back.png        # Leafy border card graphic
│   │   ├── background.jpg  # App background layout
│   │   ├── Book.js         # Booking form page
│   │   ├── Bookings.js     # User's bookings list
│   │   ├── Home.css        # Home component CSS
│   │   ├── Home.js         # Welcome home page
│   │   ├── Hotels.js       # Hotels explorer list
│   │   ├── Login.js        # User login page
│   │   ├── Register.js     # User registration page
│   │   ├── Reschedule.js   # Reschedule booking form
│   │   ├── Showreview.js   # Customers' reviews display
│   │   └── welcome.jpg     # Registration welcome panel graphic
│   ├── App.css             # Main styling configurations
│   ├── App.js              # Application routing and state initialization
│   ├── config.js           # Dynamic environment routing helper
│   ├── index.css           # Global body layout styling
│   └── index.js            # React mounting script
├── .env.example            # Environment variables example configuration
├── db.json                 # Core dataset and persistent database
├── package.json            # Scripts and dependencies configurations
├── server.js               # Node/Express local API mock server
└── vercel.json             # Vercel deployment route rewrites
```

---

## Technologies Used
- **Frontend**: React (v18.2.0), React Router DOM (v6.14.2), Bootstrap (v5.3.1)
- **Backend API**: Node JS, Express (v4.18.2), Axios (v1.4.0)
- **Deployment**: Vercel Serverless Functions

---

## Local Setup & Installation

### 1. Install Dependencies
Run the following command at the root directory of the project to install all package requirements:
```bash
npm install
```

### 2. Start the Backend API Server
To run the local mock API database server (persists changes dynamically to `db.json`), run:
```bash
node server.js
```
The server will boot up and listen on `http://localhost:4000`.

### 3. Start the React Frontend App
In a new terminal window at the root directory, run:
```bash
npm start
```
This runs the development server, booting up the client app at `http://localhost:3000` (or `http://localhost:3001` if port 3000 is occupied).

---

## Build & Production Instructions

To bundle the application for production, compile the build folder by running:
```bash
npm run build
```
This generates a minified, production-ready `build` folder that can be served using any static host or via Vercel.

---

## Vercel Deployment Configurations

The project has been fully configured for Vercel:
1. **Serverless Function**: `api/index.js` holds the serverless backend, which is deployed stateless in-memory on Vercel's Edge nodes.
2. **Path Rewrites**: `vercel.json` maps all `/api/*` endpoints directly to the Vercel function, while forwarding browser router calls back to the React build SPA.
3. **Environment Setup**: The frontend automatically routes API requests to `/api` on production deployment domains, eliminating any CORS or relative paths issues.

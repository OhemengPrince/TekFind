# TekFind

**A campus lost-and-found web app for KNUST.** Students can report items they find, post alerts for things they've lost, search by hall, college or library, and get live directions to the nearest drop-off point. The goal is to get lost IDs, phones and keys back to their owners quickly and privately.

> **Status:** working prototype. Every page and flow works using demo data stored in memory. The database, real photo uploads and email alerts are next on the roadmap.

---

## Features

- **Live Campus Feed:** recently found items and lost item alerts on the home page, with a hero search by keyword, category and campus location.
- **Browse Items:** filter every item by category, KNUST campus zone (all 6 traditional halls, the colleges, libraries, landmarks and hostels) and how recent it is.
- **Report a Found Item:** a guided form that logs an item, where it was found and which drop-off point now holds it.
- **Post a Lost Alert:** a two-step form with a live progress bar. Owners add identifying clues so finders can match the item.
- **Privacy first:** ID cards and other personal items are blurred in public listings. Owners prove an item is theirs before collecting it.
- **Campus Drop-Off Points map:** an interactive map with live location tracking and in-app walking directions to the chosen drop-off point. It shows the next turn and time left, re-routes if you go off the path, and has a "Nearest drop-off" button that picks the closest point open right now.
- **Item details:** full information on each found item, plus a strip of other items found nearby.
- **My Activity:** a student's own reports and claims in one place.
- **Staff dashboard** (`/admin`): help desk staff can see items that have gone unclaimed and send them on.

## Tech stack

| Layer | Tools |
|---|---|
| Server | Node.js, Express |
| Pages | EJS templates |
| Styling | Tailwind CSS v4 |
| Maps | Leaflet with OpenStreetMap; walking and driving routes from routing.openstreetmap.de |
| Planned | MongoDB (Mongoose), photo uploads (Multer + Sharp), email alerts (Nodemailer), sessions (express-session) |

## Getting started

You need **Node.js 22 or newer** ([nodejs.org](https://nodejs.org)).

```bash
# 1. Get the code
git clone https://github.com/OhemengPrince/TekFind.git
cd TekFind

# 2. Install packages
npm install

# 3. Create your settings file
cp .env.example .env        # on Windows: copy .env.example .env

# 4. Start the app (builds the CSS and restarts on changes)
npm run dev
```

Open **http://localhost:3000**.

### Settings (`.env`)

| Setting | What it's for |
|---|---|
| `PORT` | Port the app runs on (default `3000`) |
| `COLLEGE_DOMAIN` | Only emails ending in this domain can sign in, e.g. `st.knust.edu.gh` |
| `SESSION_SECRET` | A long random string used to secure logins |
| `MONGODB_URI` | Database connection (for the upcoming backend) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Email sending (for the upcoming alerts) |

Never commit your real `.env` file. It's already listed in `.gitignore`.

### Demo sign-in

The login page accepts any email ending in your `COLLEGE_DOMAIN`, with the code **`123456`**. Real one-time codes by email will come with the backend.

### Location on phones

Browsers only share location with secure sites. The map's live tracking works on `localhost`, and on the live site once it runs over `https://`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Runs the server and the Tailwind CSS builder together, and both restart on changes |
| `npm run build:css` | Builds a minified `public/css/output.css` for production |
| `npm start` | Runs the server without watching (use after `build:css`) |

## Project structure

```
TekFind/
├── app.js                 # Express server, routes and demo data
├── data/
│   ├── knust-locations.js # All halls, colleges, libraries, landmarks and hostels
│   └── drop-off-points.js # Drop-off points with map coordinates and opening hours
├── src/input.css          # Tailwind setup and the TekFind colour palette
├── public/                # Images, browser scripts and the built CSS
├── views/
│   ├── student/           # Home, Browse, item pages, report forms, map, My Activity
│   ├── admin/             # Staff dashboard
│   └── partials/          # Shared head and footer
└── uploads/               # Where uploaded photos will be stored
```

## Colour palette

TekFind uses KNUST-inspired colours, set once in `src/input.css`:

| Role | Colour |
|---|---|
| Primary (KNUST Forest Green) | `#05603A` |
| Primary hover (Deep Pine) | `#04472B` |
| Soft tint (Mint Wash) | `#ECFDF5` |
| Accent (KNUST Warm Gold) | `#D97706` |
| Found / success (Emerald) | `#059669` |

## Roadmap

- [ ] Save items, alerts and users in MongoDB
- [ ] Real photo uploads with automatic blurring of ID cards
- [ ] Email one-time codes for sign-in and email alerts for possible matches
- [ ] Staff accounts and sign-in for the dashboard
- [ ] Deploy online over HTTPS

## Author

Built by **Ohemeng Prince** ([@OhemengPrince](https://github.com/OhemengPrince)) for the KNUST community.

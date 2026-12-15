# ⚡ ROTA SPARK '27 — Event Portal & Live Leaderboard

<a href="https://rota-spark-27-testing.pages.dev" target="_blank" rel="noopener noreferrer">
  <img src="https://img.shields.io/badge/🌐_Live_Site-Visit_Portal-e11d48?style=for-the-badge" alt="Live Demo" />
</a>

> **One Spark. Four Teams. One Champion.**  
> Official participant registration, digital squad pass generator, live leaderboard, and organizer control panel for **ROTA SPARK '27**, organized by the **Rotaract Club of University of Moratuwa**.

🔗 **Live Example / Portal:** <a href="https://rota-spark-27-testing.pages.dev" target="_blank" rel="noopener noreferrer">https://rota-spark-27-testing.pages.dev/</a>

---

## 🌟 Overview

**ROTA SPARK '27** is a lightweight, serverless web application designed to manage large-scale university event team allocations and real-time scoring. Participants register using their university index number, get balanced into one of four Marvel-themed squads (**Spider-Man**, **Green Goblin**, **Venom**, and **Doctor Octopus**), receive an instant **Digital Squad Pass**, and track live challenge standings throughout the event.

---

## ✨ Key Features

### 1. 🎯 Balanced Squad Registration & Digital Pass (`index.html` & `squad.html`)
* **Smart Auto-Balancing:** Automatically assigns incoming participants to the squad with the fewest members to ensure fair team sizes.
* **Duplicate Prevention:** Returning participants entering an already-registered index number are seamlessly redirected to their existing squad pass.
* **Official Digital Squad Pass:** Displays custom squad artwork, operative name, index ID, confetti celebration for new recruits, and quick navigation links.

### 2. 🏆 Interactive Live Leaderboard (`leaderboard.html`)
* **Dynamic Arena Status:** Displays *"The Battle Awaits"* prior to scoring, automatically updating to crown the current leader (or tied leaders) once points are logged.
* **3D Flip Team Cards:** Clicking any squad card triggers a smooth 3D flip animation revealing detailed squad performance metrics—total points, average points per round, operative count, progress bars, and per-challenge rank badges (`🥇 1st`, `🥈 2nd`, `🥉 3rd`, `4th`).
* **Challenge & Test Breakdown Table:** Transparent round-by-round score matrix across all four teams.
* **Auto-Refresh:** Syncs automatically every 15 seconds.

### 3. 👥 Squad Operatives Directory (`operatives.html`)
* **Organized Team Rosters:** Displays all registered participants grouped into their respective squads.
* **Instant Search:** Real-time filtering by student name, university index number, or squad name.

### 4. 🔐 Organizer Admin Control Panel (`admin.html`)
* **Password-Protected Access:** Secured behind an organizer login gate.
* **Test & Challenge Score Manager:** Create custom event rounds/tests, input individual squad scores, and automatically recalculate overall standings.
* **Squad Roster Management:** Reassign participants between squads via dropdown or remove entries, plus one-click **CSV Export**.
* **Local Organizer Notes:** Quick browser-stored scratchpad for event reminders and bonus/penalty notes without cluttering the backend database.

---

## 🗂️ Project Structure

```text
├── index.html          # Participant registration & login portal
├── squad.html          # Personalized Digital Squad Pass with confetti effect
├── leaderboard.html    # Live standings, 3D flip stat cards & round breakdown
├── operatives.html     # Searchable directory of all registered squad members
├── admin.html          # Password-protected organizer dashboard
├── config.js           # Central configuration (API URL, Admin Password, Team Themes)
└── README.md           # Project documentation
```

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, Tailwind CSS (CDN), Vanilla JavaScript
* **Animations & UI:** Custom CSS 3D Transforms, Canvas Confetti
* **Backend & Database:** Google Apps Script (Web App) + Google Sheets (`Registrations`, `Scores`, `Tests` tabs)
* **Hosting:** Cloudflare Pages / GitHub Pages

---

## 🚀 Setup & Deployment

1. **Configure Google Sheets Backend:**
   * Create a Google Sheet with a `Registrations` tab (`Timestamp`, `Full Name`, `Index Number`, `Team`).
   * Open **Extensions → Apps Script**, paste the backend script, and deploy it as a **Web App** (*Execute as: Me*, *Who has access: Anyone*).
2. **Update `config.js`:**
   * Paste your deployed Google Apps Script Web App URL into `GOOGLE_SCRIPT_URL`.
   * Set your desired organizer password in `ADMIN_PASSWORD`.
   * Ensure team character artwork paths in `TEAMS` match your repository assets.
3. **Deploy Frontend:**
   * Push the repository to GitHub and connect it to **Cloudflare Pages** or **GitHub Pages** for instant static hosting.

---

## 🤝 Credits

Developed for the **Rotaract Club of University of Moratuwa** — *ROTA SPARK '27*.

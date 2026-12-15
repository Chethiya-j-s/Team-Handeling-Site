// ==========================================
// ROTA-SPARK SHARED CONFIGURATION
// ==========================================
const CONFIG = {
  // ඔයාගේ Google Apps Script Web App URL එක මෙතන තියෙන්න දෙන්න
  GOOGLE_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyqu906axbfsr7ThY9-sLj4eQtw5ikhEBOUAjz0jFjaQ7OGTheC88zU87mA_gaeCAuegA/exec", 
  
  // Admin Password එක
  ADMIN_PASSWORD: "123456",

  TEAMS: {
    "Spider-Man": {
      id: "spiderman",
      name: "Team Spider-Man",
      shortName: "Spider-Man",
      tagline: "With Great Power",
      color: "#ef4444",
      bgGlow: "rgba(239, 68, 68, 0.28)",
      badgeClass: "bg-red-500/20 text-red-400 border-red-500/40",
      image: "spiderman.png",
      icon: "🕷️"
    },
    "Green Goblin": {
      id: "goblin",
      name: "Team Green Goblin",
      shortName: "Green Goblin",
      tagline: "Oscorp Elite",
      color: "#22c55e",
      bgGlow: "rgba(34, 197, 94, 0.28)",
      badgeClass: "bg-green-500/20 text-green-400 border-green-500/40",
      image: "goblin.png",
      icon: "🎃"
    },
    "Venom": {
      id: "venom",
      name: "Team Venom",
      shortName: "Venom",
      tagline: "We Are Symbiote",
      color: "#38bdf8",
      bgGlow: "rgba(56, 189, 248, 0.28)",
      badgeClass: "bg-sky-500/20 text-sky-400 border-sky-500/40",
      image: "venom.png",
      icon: "🖤"
    },
    "Doctor Octopus": {
      id: "docock",
      name: "Team Doctor Octopus",
      shortName: "Doctor Octopus",
      tagline: "Superior Intellect",
      color: "#f59e0b",
      bgGlow: "rgba(245, 158, 11, 0.28)",
      badgeClass: "bg-amber-500/20 text-amber-400 border-amber-500/40",
      image: "docock.png",
      icon: "🦾"
    }
  }
};

function isValidIndex(idx) {
  return /^26[012]\d{3}[A-Z]$/.test(idx.trim().toUpperCase());
}
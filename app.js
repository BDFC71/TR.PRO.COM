/* TR.PRO.COM — tournament data + rendering.
   Standings are computed from fixture results: win = 3, draw = 1, loss = 0.
   Fixtures with score: null are upcoming. */

const TEAMS = [
  { id: "DT", name: "Dhaka Thunder",      city: "Dhaka",       group: "A", color: "#DC2626" },
  { id: "CK", name: "Chittagong Kings",   city: "Chittagong",  group: "A", color: "#2563EB" },
  { id: "SS", name: "Sylhet Stars",       city: "Sylhet",      group: "A", color: "#F59E0B" },
  { id: "KW", name: "Khulna Warriors",    city: "Khulna",      group: "A", color: "#7C3AED" },
  { id: "RR", name: "Rajshahi Rovers",    city: "Rajshahi",    group: "B", color: "#059669" },
  { id: "BB", name: "Barisal Bulls",      city: "Barisal",     group: "B", color: "#EA580C" },
  { id: "CC", name: "Cumilla Comets",     city: "Cumilla",     group: "B", color: "#0891B2" },
  { id: "MM", name: "Mymensingh Mavericks", city: "Mymensingh", group: "B", color: "#DB2777" },
];

const TOURNAMENTS = [
  {
    name: "TR Pro League 2026",
    format: "League · Group + Knockout",
    status: "live",
    statusLabel: "LIVE",
    slots: "8 / 8 teams",
    prize: "৳50,000",
    date: "1 Dec 2026 — 28 Feb 2027",
    note: "Group stage in progress — 12 of 12 group matches played.",
    progress: 80,
  },
  {
    name: "TR Champions Cup",
    format: "Knockout Cup · 8 teams",
    status: "upcoming",
    statusLabel: "UPCOMING",
    slots: "5 / 8 teams",
    prize: "৳25,000",
    date: "Starts 15 Mar 2027",
    note: "Registration open — 3 slots left.",
    progress: 62,
  },
  {
    name: "TR Super Cup 2025",
    format: "Group + Knockout · 8 teams",
    status: "end",
    statusLabel: "END",
    slots: "8 / 8 teams",
    prize: "৳20,000",
    date: "Finished 30 Nov 2025",
    note: "Champions: Cumilla Comets — beat Dhaka Thunder 2-1 in the final.",
    progress: 100,
  },
];

/* Fixtures: score null = upcoming. stage: "Group" or "Semi-Final"/"Final". */
const FIXTURES = [
  // Group A
  { id: 1,  stage: "Group A", date: "06 Dec 2026", home: "DT", away: "CK", hs: 2, as: 1 },
  { id: 2,  stage: "Group A", date: "06 Dec 2026", home: "SS", away: "KW", hs: 0, as: 0 },
  { id: 3,  stage: "Group A", date: "13 Dec 2026", home: "DT", away: "SS", hs: 3, as: 2 },
  { id: 4,  stage: "Group A", date: "13 Dec 2026", home: "CK", away: "KW", hs: 1, as: 0 },
  { id: 5,  stage: "Group A", date: "20 Dec 2026", home: "DT", away: "KW", hs: 1, as: 1 },
  { id: 6,  stage: "Group A", date: "20 Dec 2026", home: "CK", away: "SS", hs: 2, as: 2 },
  // Group B
  { id: 7,  stage: "Group B", date: "07 Dec 2026", home: "RR", away: "BB", hs: 2, as: 0 },
  { id: 8,  stage: "Group B", date: "07 Dec 2026", home: "CC", away: "MM", hs: 1, as: 1 },
  { id: 9,  stage: "Group B", date: "14 Dec 2026", home: "RR", away: "CC", hs: 1, as: 2 },
  { id: 10, stage: "Group B", date: "14 Dec 2026", home: "BB", away: "MM", hs: 3, as: 1 },
  { id: 11, stage: "Group B", date: "21 Dec 2026", home: "RR", away: "MM", hs: 0, as: 0 },
  { id: 12, stage: "Group B", date: "21 Dec 2026", home: "BB", away: "CC", hs: 1, as: 2 },
  // Knockouts (decided by the group tables)
  { id: 13, stage: "Semi-Final 1", date: "10 Jan 2027", home: "DT", away: "RR", hs: null, as: null },
  { id: 14, stage: "Semi-Final 2", date: "11 Jan 2027", home: "CC", away: "CK", hs: null, as: null },
  { id: 15, stage: "Grand Final",  date: "18 Jan 2027", home: "TBD", away: "TBD", hs: null, as: null },
];

const teamById = Object.fromEntries(TEAMS.map((t) => [t.id, t]));
function teamName(id) {
  return id === "TBD" ? "TBD" : teamById[id].name;
}

/* ---------- Tournament cards ---------- */
function renderTournaments() {
  const wrap = document.getElementById("tournamentCards");
  wrap.innerHTML = TOURNAMENTS.map((t) => `
    <article class="tournament-card">
      <div class="card-top">
        <span class="card-format">${t.format}</span>
        <span class="badge badge-${t.status}">${t.statusLabel}</span>
      </div>
      <h3>${t.name}</h3>
      <div class="card-meta">
        <div>📅 ${t.date}</div>
        <div>👥 Teams: <strong>${t.slots}</strong></div>
        <div>🏆 Prize: <strong>${t.prize}</strong></div>
      </div>
      <div class="card-progress"><i style="width:${t.progress}%"></i></div>
      <div class="card-note">${t.note}</div>
    </article>`).join("");
}

/* ---------- Standings (computed from results) ---------- */
function computeStandings(group) {
  const table = {};
  TEAMS.filter((t) => t.group === group).forEach((t) => {
    table[t.id] = { id: t.id, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 };
  });
  FIXTURES.forEach((f) => {
    if (f.hs === null || !table[f.home] || !table[f.away]) return; // upcoming or knockout
    const h = table[f.home], a = table[f.away];
    h.p++; a.p++;
    h.gf += f.hs; h.ga += f.as;
    a.gf += f.as; a.ga += f.hs;
    if (f.hs > f.as) { h.w++; a.l++; h.pts += 3; }
    else if (f.hs < f.as) { a.w++; h.l++; a.pts += 3; }
    else { h.d++; a.d++; h.pts++; a.pts++; }
  });
  return Object.values(table).sort((x, y) =>
    y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf
  );
}

function renderStandings() {
  ["A", "B"].forEach((group) => {
    const tbody = document.getElementById("standings" + group);
    tbody.innerHTML = computeStandings(group).map((r, i) => `
      <tr class="${i < 2 ? "qualify" : ""}">
        <td>${i + 1}</td>
        <td>${teamName(r.id)}</td>
        <td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td>
        <td>${r.gf}</td><td>${r.ga}</td><td>${r.gf - r.ga}</td>
        <td class="pts">${r.pts}</td>
      </tr>`).join("");
  });
}

/* ---------- Fixtures with filters ---------- */
let currentFilter = "all";

function renderFixtures() {
  const list = document.getElementById("fixtureList");
  const shown = FIXTURES.filter((f) => {
    if (currentFilter === "results") return f.hs !== null;
    if (currentFilter === "upcoming") return f.hs === null;
    return true;
  });
  list.innerHTML = shown.map((f) => {
    const played = f.hs !== null;
    return `
    <div class="fixture">
      <div class="fixture-date">${f.date}<small>${f.stage}</small></div>
      <div class="fixture-teams">${teamName(f.home)} <span class="vs">vs</span> ${teamName(f.away)}</div>
      ${played
        ? `<div class="fixture-score">${f.hs} - ${f.as}</div>`
        : `<div class="fixture-score upcoming">UPCOMING</div>`}
    </div>`;
  }).join("") || `<p style="color:var(--muted)">No fixtures in this view yet.</p>`;
}

document.getElementById("fixtureTabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  renderFixtures();
});

/* ---------- Teams ---------- */
function renderTeams() {
  const grid = document.getElementById("teamGrid");
  grid.innerHTML = TEAMS.map((t) => `
    <div class="team-card">
      <div class="crest" style="background:${t.color}">${t.id}</div>
      <h3>${t.name}</h3>
      <p>${t.city} · Group ${t.group}</p>
    </div>`).join("");
}

/* ---------- Mobile nav ---------- */
document.getElementById("navToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll(".main-nav a").forEach((a) =>
  a.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"))
);

/* ---------- Init ---------- */
renderTournaments();
renderStandings();
renderFixtures();
renderTeams();

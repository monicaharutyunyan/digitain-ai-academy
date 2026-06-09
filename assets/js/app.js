/* ============================================================
   Digitain AI Academy — app shell + shared UI helpers
   ============================================================ */

const ICONS = {
  dashboard: '<path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>',
  paths:     '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 4.5A2.5 2.5 0 0 1 6.5 2H20v15"/><path d="M4 4.5v15"/>',
  catalog:   '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  trophy:    '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
  cert:      '<circle cx="12" cy="9" r="6"/><path d="M9 14l-1 7 4-2 4 2-1-7"/>',
  users:     '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  content:   '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  assign:    '<path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  analytics: '<path d="M3 3v18h18M18 17V9M13 17V5M8 17v-3"/>',
  settings:  '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  search:    '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>',
  bell:      '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>',
  play:      '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  clock:     '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  book:      '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  download:  '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  doc:       '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6"/>',
  check:     '<path d="M20 6L9 17l-5-5"/>',
  lock:      '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  plus:      '<path d="M12 5v14M5 12h14"/>',
  flame:     '<path d="M12 2s4 4 4 8a4 4 0 0 1-8 0c0-1 .5-2 .5-2S6 10 6 13a6 6 0 0 0 12 0c0-5-6-11-6-11z"/>',
  arrow:     '<path d="M5 12h14M12 5l7 7-7 7"/>',
  export:    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M16 6l-4-4-4 4M12 2v13"/>',
  filter:    '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
};

function icon(name, size = 18, cls = "") {
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
}

/* Navigation definitions per portal ----------------------------- */
const LEARNER_NAV = [
  { label: "Dashboard",     icon: "dashboard", href: "dashboard.html" },
  { label: "My Learning",   icon: "paths",     href: "my-learning.html" },
  { label: "Course Catalog",icon: "catalog",   href: "catalog.html" },
  { label: "Achievements",  icon: "trophy",    href: "achievements.html" },
];

const ADMIN_NAV = [
  { label: "Overview",      icon: "dashboard", href: "dashboard.html" },
  { label: "Users",         icon: "users",     href: "users.html" },
  { label: "Content",       icon: "content",   href: "content.html" },
  { label: "Assignments",   icon: "assign",    href: "assignments.html" },
  { label: "Analytics",     icon: "analytics", href: "analytics.html" },
];

/* Render the full app shell. Page calls renderShell({...}) then
   writes its own markup into #content.                            */
function renderShell({ portal = "learner", active = "", title = "" }) {
  const isAdmin = portal === "admin";
  const nav = isAdmin ? ADMIN_NAV : LEARNER_NAV;
  const navLabel = isAdmin ? "Administration" : "Learning";
  const switchHref = isAdmin ? "../learner/dashboard.html" : "../admin/dashboard.html";
  const switchLabel = isAdmin ? "Switch to Learner" : "Admin Portal";

  const navHtml = nav.map(n => `
    <a class="nav-item ${n.href === active ? "active" : ""}" href="${n.href}">
      ${icon(n.icon, 18, "ico")}<span>${n.label}</span>
    </a>`).join("");

  document.body.innerHTML = `
    <div class="app">
      <aside class="sidebar">
        <div class="brand">
          <img class="brand-logo-img" src="../assets/img/digitain-logo.svg" alt="Digitain" />
          <div style="width:1px;height:22px;background:rgba(255,255,255,.15)"></div>
          <div class="brand-sub" style="padding:0">AI Academy</div>
        </div>

        <div class="nav-section">
          <div class="nav-label">${navLabel}</div>
          ${navHtml}
        </div>

        <div class="nav-spacer"></div>

        <div class="nav-section">
          <a class="nav-item" href="${switchHref}">${icon("settings",18,"ico")}<span>${switchLabel}</span></a>
        </div>
        <div class="side-foot">
          <div class="side-user">
            <div class="avatar" style="width:36px;height:36px">${CURRENT_USER.initials}</div>
            <div>
              <div class="nm">${CURRENT_USER.name}</div>
              <div class="rl">${isAdmin ? "Administrator" : CURRENT_USER.role}</div>
            </div>
          </div>
        </div>
      </aside>

      <div class="main">
        <header class="topbar">
          <div class="page-title">${title}</div>
          <div class="spacer"></div>
          <div class="search">
            ${icon("search", 16)}
            <input placeholder="Search courses, lessons, people…" />
          </div>
          <div class="lang-toggle">
            <button class="on">EN</button><button>ՀՅ</button>
          </div>
          <button class="icon-btn">${icon("bell",18)}<span class="dot"></span></button>
        </header>
        <main class="content" id="content"></main>
      </div>
    </div>`;
}

/* SVG progress ring helper -------------------------------------- */
function ring(pct, color = "var(--brand)", size = 76) {
  const r = (size - 10) / 2, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
  return `<div class="ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}">
      <circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="var(--border)" stroke-width="8" fill="none"/>
      <circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="${color}" stroke-width="8" fill="none"
        stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}"/>
    </svg>
    <div class="val">${pct}%</div>
  </div>`;
}

function bar(pct, cls = "") {
  return `<div class="bar ${cls}"><span style="width:${pct}%"></span></div>`;
}

function statusChip(status) {
  const map = {
    "Active": "green", "Completed": "blue", "At risk": "amber",
    "Not started": "", "Scheduled": "blue",
  };
  return `<span class="chip ${map[status] || ""} dot">${status}</span>`;
}

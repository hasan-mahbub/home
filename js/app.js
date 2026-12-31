/* =============================================================================
   app.js — renders the site from content.js and handles navigation.
   You don't need to edit this file to update your content.
   ========================================================================== */

/* ---------- inline SVG icons (no external dependencies) ---------- */
const ICON = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.8-2.05 3.7-2.05 3.96 0 4.69 2.6 4.69 5.98V21h-4v-5.3c0-1.26-.02-2.9-1.76-2.9-1.76 0-2.03 1.37-2.03 2.8V21H9z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.38.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85l-.01 2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
  researchgate: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a3.19 3.19 0 0 0-.112.437 8.37 8.37 0 0 0-.078.53c-.02.19-.035.42-.05.727-.01.282-.013.621-.013 1.016 0 .394.004.73.014 1.017.014.306.03.536.05.727.02.19.044.368.077.53.032.163.07.307.113.436.243.743.65 1.303 1.214 1.68.564.376 1.255.564 2.073.564.81 0 1.514-.197 2.085-.588.57-.392.978-.95 1.213-1.676.112-.338.188-.712.226-1.122a16.5 16.5 0 0 0 .035-.8c.003-.24.003-.48.003-.717 0-.24 0-.48-.004-.608a8.6 8.6 0 0 0-.05-.713 6.7 6.7 0 0 0-.076-.53 3.65 3.65 0 0 0-.114-.447c-.235-.726-.642-1.284-1.213-1.676C21.1.197 20.396 0 19.586 0zm0 1.244c.465 0 .868.11 1.21.329.342.218.6.57.774 1.055.064.18.113.368.146.566.033.198.057.413.07.646.013.233.02.48.02.74 0 .26-.007.507-.02.74a4.75 4.75 0 0 1-.07.646 2.37 2.37 0 0 1-.146.566c-.174.485-.432.837-.774 1.055-.342.218-.745.328-1.21.328-.464 0-.867-.11-1.21-.328-.341-.218-.6-.57-.773-1.055a2.37 2.37 0 0 1-.147-.566 4.75 4.75 0 0 1-.07-.646 11.98 11.98 0 0 1-.02-.74c0-.26.007-.507.02-.74.013-.233.037-.448.07-.646.033-.198.082-.386.147-.566.173-.485.432-.837.773-1.055.343-.219.746-.329 1.21-.329zM8.512 4.926c-1.258 0-2.37.254-3.335.762A5.71 5.71 0 0 0 2.89 7.806C2.323 8.746 2.04 9.843 2.04 11.1v4.615c0 1.258.283 2.355.85 3.294a5.71 5.71 0 0 0 2.287 2.117c.965.508 2.077.762 3.335.762 1.244 0 2.35-.254 3.315-.762a5.71 5.71 0 0 0 2.29-2.117c.566-.939.85-2.036.85-3.294v-1.212c0-.818-.273-1.21-.818-1.21h-4.08c-.546 0-.818.272-.818.818 0 .545.272.818.818.818h3.08v.998c0 .848-.182 1.577-.546 2.188a3.67 3.67 0 0 1-1.516 1.409c-.65.327-1.405.49-2.265.49-.859 0-1.613-.163-2.264-.49a3.67 3.67 0 0 1-1.516-1.41c-.364-.61-.546-1.34-.546-2.188V11.1c0-.848.182-1.577.546-2.188a3.67 3.67 0 0 1 1.516-1.409c.65-.327 1.405-.49 2.264-.49.726 0 1.37.117 1.93.352.561.235 1.03.577 1.41 1.027.378.45.67.993.874 1.63l.01.034c.14.405.42.608.84.608.49 0 .734-.272.734-.818 0-.137-.023-.287-.068-.448a4.77 4.77 0 0 0-1.09-1.986 5.15 5.15 0 0 0-1.92-1.35c-.756-.315-1.597-.472-2.523-.472z"/></svg>',
  scholar: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v3.5l7 3.82 7-3.82v-3.5l-7 3.82-7-3.82z"/></svg>',
  orcid: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947 0 .525-.422.947-.947.947-.525 0-.946-.422-.946-.947 0-.516.421-.947.946-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  about: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
  projects: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  bio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  resume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/></svg>',
  research: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/></svg>',
  chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m15 18-6-6 6-6"/></svg>',
  chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg>',
};

const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* image that falls back to a placeholder if the file is missing */
function mediaImg(src, placeholderText) {
  if (!src) return `<div class="placeholder">${esc(placeholderText)}</div>`;
  return `<img src="${esc(src)}" alt="${esc(placeholderText)}"
            onerror="this.parentNode.innerHTML='<div class=\\'placeholder\\'>${esc(placeholderText)}</div>'">`;
}

/* ===========================================================================
   SIDEBAR
   ======================================================================== */
function renderSidebar() {
  const p = CONTENT.profile;
  const L = p.links || {};

  const linkBtn = (url, icon, label) =>
    url ? `<a class="icon-btn" href="${esc(url.startsWith("http") || url.includes("@") ? (url.includes("@") && !url.startsWith("http") ? "mailto:" + url : url) : url)}" target="_blank" rel="noopener" title="${esc(label)}">${icon}</a>` : "";

  const avatar = p.photo
    ? `<div class="avatar"><img src="${esc(p.photo)}" alt="${esc(p.name)}"
         onerror="this.parentNode.innerHTML='${esc(p.initials || "")}'"></div>`
    : `<div class="avatar">${esc(p.initials || "")}</div>`;

  const certs = (p.certifications || []).map(c => `
    ${c.image ? `<div class="cert-thumb"><img src="${esc(c.image)}" alt="${esc(c.name)}" onerror="this.parentNode.style.display='none'"></div>` : ""}
    <div class="cert-name">${esc(c.name)}</div>
  `).join("");

  const skills = (p.coreSkills || []).map(s => `<li>${esc(s)}</li>`).join("");

  document.getElementById("sidebar").innerHTML = `
    <div class="card sb-block sb-identity">
      ${avatar}
      <div class="sb-name">${esc(p.name)}</div>
      <div class="sb-tagline">${esc(p.tagline)}</div>
      <div class="sb-location">${ICON.pin}${esc(p.location)}</div>
    </div>

    <div class="card sb-block">
      <div class="sb-label">${ICON.link} Professional Links</div>
      <div class="links-row">
        ${linkBtn(L.linkedin, ICON.linkedin, "LinkedIn")}
        ${linkBtn(L.github, ICON.github, "GitHub")}
        ${linkBtn(L.researchgate, ICON.researchgate, "Researchgate")}
        ${linkBtn(L.scholar, ICON.scholar, "Google Scholar")}
        ${linkBtn(L.orcid, ICON.orcid, "ORCID")}
        ${L.email ? `<a class="icon-btn" href="mailto:${esc(L.email)}" title="Email">${ICON.mail}</a>` : ""}
      </div>
    </div>

    ${p.welcome ? `<div class="card sb-block about-only-mobile">
      <div class="sb-label">Welcome</div>
      <div class="welcome-text">${esc(p.welcome)}</div>
    </div>` : ""}

    ${p.availability ? `<div class="card sb-block about-only-mobile">
      <div class="sb-label">Availability</div>
      <div class="availability-text"><strong>${esc(p.availability)}</strong></div>
    </div>` : ""}

    ${skills ? `<div class="card sb-block about-only-mobile">
      <div class="sb-label">Core Skills</div>
      <ul class="skill-list">${skills}</ul>
    </div>` : ""}

    ${certs ? `<div class="card sb-block about-only">
      <div class="sb-label">Certifications</div>
      ${certs}
    </div>` : ""}

    
  `;
}

/* ===========================================================================
   PANELS
   ======================================================================== */
function panelAbout() {
  const a = CONTENT.about;
  const sections = (a.sections || []).map(s => `
    <div class="about-section-title">${esc(s.title)}</div>
    <div class="about-section-body">${esc(s.body)}</div>
  `).join("");
  return `
    <div class="section-head">${ICON.about} About</div>
    <div class="content-card">
      <div class="about-title">${esc(a.heading)}</div>
      <div class="about-subtitle">${esc(a.subtitle)}</div>
      ${(a.paragraphs || []).map(p => `<p class="about-p">${esc(p)}</p>`).join("")}
      ${sections}
    </div>`;
}

function projectCards(list) {
  return (list || []).map(p => {
    const tags = (p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("");
    return `
      <div class="project-item">
        <div class="project-media">${mediaImg(p.image, p.title)}</div>
        <div class="project-info">
          <h3>${esc(p.title)}</h3>
          <p class="desc">${esc(p.description || p.blurb)}</p>
          <div class="tag-row">${tags}</div>
          ${p.link
            ? `<a class="btn btn-primary" href="${esc(p.link)}" target="_blank" rel="noopener">Read More</a>`
            : `<span class="btn btn-disabled" title="Add a link in content.js">Read More</span>`}
        </div>
      </div>`;
  }).join("");
}
function panelResearch() {
  const cards = projectCards(CONTENT.research);
  return `
    <div class="section-head">${ICON.research} Research &amp; Publications</div>
    <div class="project-list">${cards || `<div class="content-card">No items yet.</div>`}</div>`;
}
function panelProjects() {
  const cards = projectCards(CONTENT.projects);
  return `
    <div class="section-head">${ICON.projects} Projects</div>
    <div class="project-list">${cards || `<div class="content-card">No projects yet.</div>`}</div>`;
}

function panelBio() {
  const exp = (CONTENT.experience || []).map(e => `
    <div class="tl-item ${e.current ? "current" : ""}">
      <div class="tl-dates">
        <span class="tl-chip">${esc(e.start)}${e.end ? " — " + esc(e.end) : ""}</span>
        ${e.current ? `<span class="tl-chip live">Current</span>` : ""}
      </div>
      <div class="tl-role">${esc(e.role)}</div>
      <div class="tl-org">${esc(e.org)}</div>
      ${e.detail ? `<div class="tl-detail">${esc(e.detail).replace(/\n/g, "<br>").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</div>` : ""}
    </div>`).join("");

  const edu = (CONTENT.education || []).map(e => `
    <div class="edu-card">
      <div class="edu-dates">${esc(e.start)} — ${esc(e.end)}</div>
      <div class="edu-degree">${esc(e.degree)}</div>
      <div class="edu-school">${esc(e.school)}</div>
    </div>`).join("");

  const skills = (CONTENT.skills || []).map(c => `
    <div class="skill-cat">
      <div class="skill-cat-name">${esc(c.group)}</div>
      <div class="chip-row">${(c.items || []).map(i => `<span class="tag">${esc(i)}</span>`).join("")}</div>
    </div>`).join("");

  const awards = (CONTENT.awards || []).map(a => `<div class="award-item">${esc(a)}</div>`).join("");

  return `
    <div class="section-head">${ICON.bio} Bio</div>
    <div class="content-card">
      <div class="bio-group">
        <div class="about-section-title" style="margin-top:0">Experience</div>
        <div class="timeline">${exp}</div>
      </div>
      <div class="bio-group">
        <div class="about-section-title">Education</div>
        ${edu}
      </div>
      <div class="bio-group">
        <div class="about-section-title">Skills</div>
        ${skills}
      </div>
      ${awards ? `<div class="bio-group">
        <div class="about-section-title">Awards & Service</div>
        ${awards}
      </div>` : ""}
    </div>`;
}

function panelContact() {
  const c = CONTENT.contact || {};
  return `
    <div class="section-head">${ICON.mail} Contact</div>
    <div class="content-card">
      <div class="contact-wrap">
        ${c.intro ? `<p class="about-p">${esc(c.intro)}</p>` : ""}
        <form id="contact-form">
          <div class="form-group"><label>Name</label><input type="text" name="name" required placeholder="Your name"></div>
          <div class="form-group"><label>Email</label><input type="email" name="email" required placeholder="you@example.com"></div>
          <div class="form-group"><label>Message</label><textarea name="message" rows="5" required placeholder="Your message"></textarea></div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Send</button></div>
          <div class="form-note" id="contact-note"></div>
        </form>
      </div>
    </div>`;
}
function wireContact() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const c = CONTENT.contact || {};
  const note = document.getElementById("contact-note");
  form.onsubmit = async (ev) => {
    ev.preventDefault();
    const data = { name: form.name.value, email: form.email.value, message: form.message.value };
    if (c.formspreeId) {
      try {
        const r = await fetch("https://formspree.io/f/" + c.formspreeId, {
          method: "POST", headers: { "Accept": "application/json" }, body: new FormData(form),
        });
        note.textContent = r.ok ? "Thanks — your message was sent." : "Something went wrong. Please email me directly.";
        if (r.ok) form.reset();
      } catch (e) { note.textContent = "Network error. Please email me directly."; }
    } else {
      const to = (CONTENT.profile.links && CONTENT.profile.links.email) || "";
      const subject = encodeURIComponent("Portfolio contact from " + data.name);
      const body = encodeURIComponent(data.message + "\n\n— " + data.name + " (" + data.email + ")");
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      note.textContent = "Opening your email app…";
    }
  };
}

function panelResume() {
  const r = CONTENT.resume || {};
  if (!r.file) {
    return `<div class="section-head">${ICON.resume} Resume</div>
      <div class="content-card"><div class="resume-fallback">Add a resume path in content.js.</div></div>`;
  }
  return `
    <div class="section-head">${ICON.resume} Resume</div>
    <div class="content-card">
      <div class="resume-bar">
        <a class="btn btn-primary" href="${esc(r.file)}" target="_blank" rel="noopener">Open / Download Resume</a>
      </div>
      <object class="resume-frame" data="${esc(r.file)}" type="application/pdf">
        <div class="resume-fallback">Preview unavailable here — use the button above.
          Make sure your PDF is at <strong>${esc(r.file)}</strong>.</div>
      </object>
    </div>`;
}

/* ===========================================================================
   NAV / TABS
   ======================================================================== */
const TABS = [
  { id: "about",    label: "About",    icon: ICON.about,    render: panelAbout },
  { id: "bio",      label: "Bio",      icon: ICON.bio,      render: panelBio },
  { id: "research", label: "Research", icon: ICON.research, render: panelResearch },
  { id: "projects", label: "Projects", icon: ICON.projects, render: panelProjects },
  { id: "resume",   label: "Resume",   icon: ICON.resume,   render: panelResume },
  { id: "contact",  label: "Contact",  icon: ICON.mail,     render: panelContact, after: wireContact },
];

function buildPanels() {
  document.getElementById("main").innerHTML = TABS.map(t =>
    `<section class="panel" id="panel-${t.id}">${t.render()}</section>`).join("");
}

function buildDock() {
  document.getElementById("dock").innerHTML = TABS.map(t => `
    <button class="dock-btn" data-tab="${t.id}">
      <span class="dock-icon">${t.icon}</span>
      <span class="dock-label">${esc(t.label)}</span>
    </button>`).join("");
  document.querySelectorAll(".dock-btn").forEach(b => b.onclick = () => showTab(b.dataset.tab));
}

function showTab(id) {
  document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === "panel-" + id));
  document.querySelectorAll(".dock-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === id));
  document.body.dataset.tab = id;
  const tab = TABS.find(t => t.id === id);
  if (tab && tab.after) tab.after();
  if (history.replaceState) history.replaceState(null, "", "#" + id);
}

/* ---------- init ---------- */
document.title = (CONTENT.profile.name || "Portfolio") + " - Home";
renderSidebar();
buildPanels();
buildDock();
const _ids = TABS.map(t => t.id);
const _start = _ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : "about";
showTab(_start);

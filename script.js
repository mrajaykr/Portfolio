const STORAGE_KEY = "ajay_dashboard_portfolio_v2";
const GH_CONFIG_KEY = "ajay_gh_sync_config";
let syncTimer = null;

const DEVICON_MAP = {
  html: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  html5: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  css: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  css3: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  javascript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  react: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  "c++": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  c: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
  mongodb: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  mysql: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  postgresql: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  firebase: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  flask: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
  git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  github: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  pandas: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
  arduino: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg",
  nodejs: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
};

const DEFAULT_DATA = {
  passcode: "admin123",
  profile: {
    name: "Ajay Kumar",
    role: "Full Stack Web Developer",
    summary:
      "Computer Science Engineering student with a Diploma in Electronics and hands-on experience in C++, Python, JavaScript, and web development. Interested in software development and building practical, user-focused applications.",
    email: "ajaykumar.csengineer@gmail.com",
    phone: "+91 9472432140",
    location: "Muzaffarpur, Bihar, India",
    github: "https://github.com/mrajaykr",
    linkedin: "https://linkedin.com/in/mrajaykumar1",
    photo: "profile.jpg",
    photoTransform: { tx: 0, ty: 0, zoom: 1 },
    resumeData: "",
    resumeName: ""
  },
  achievement: "🏆 Secured 1st Prize in the World Hindi Olympiad Competition at Graduation Level",
  skills: [
    { id: 1, name: "HTML5", icon: DEVICON_MAP.html5 },
    { id: 2, name: "CSS3", icon: DEVICON_MAP.css3 },
    { id: 3, name: "JavaScript", icon: DEVICON_MAP.javascript },
    { id: 4, name: "Python", icon: DEVICON_MAP.python },
    { id: 5, name: "Java", icon: DEVICON_MAP.java },
    { id: 6, name: "C++", icon: DEVICON_MAP["c++"] },
    { id: 7, name: "Flask", icon: DEVICON_MAP.flask },
    { id: 8, name: "Firebase", icon: DEVICON_MAP.firebase },
    { id: 9, name: "MySQL", icon: DEVICON_MAP.mysql },
    { id: 10, name: "PostgreSQL", icon: DEVICON_MAP.postgresql },
    { id: 11, name: "MongoDB", icon: DEVICON_MAP.mongodb },
    { id: 12, name: "Git", icon: DEVICON_MAP.git }
  ],
  certifications: [
    { id: 1, title: "Programming in Java", issuer: "NPTEL", date: "Scored 86%", preview: "", previewType: "" },
    { id: 2, title: "OCI 2025 Certified AI Foundations Associate", issuer: "Oracle", date: "2025", preview: "", previewType: "" },
    { id: 3, title: "MongoDB Overview: Core Concepts & Architecture", issuer: "MongoDB", date: "Certified", preview: "", previewType: "" },
    { id: 4, title: "Tata GenAI Powered Data Analytics Simulation", issuer: "Forage", date: "Completed", preview: "", previewType: "" },
    { id: 5, title: "Web Design & Development", issuer: "Skill India Digital Hub", date: "Certified", preview: "", previewType: "" },
    { id: 6, title: "Introduction to Artificial Intelligence", issuer: "IBM SkillsBuild", date: "Certified", preview: "", previewType: "" }
  ],
  education: [
    { id: 1, degree: "Bachelor of Technology in CSE", org: "Dr. C.V. Raman University, Vaishali, Bihar", period: "Expected 2027" },
    { id: 2, degree: "Diploma in ECE (CGPA: 8.34)", org: "G.P. Darbhanga, Bihar", period: "2021 - 2024" }
  ],
  internships: [
    {
      id: 1,
      role: "PCB Designing Intern",
      org: "NIELIT, Patna",
      period: "Nov 2023 - Dec 2023",
      desc: "Designed PCB layouts and learned circuit optimization techniques.",
      preview: "",
      previewType: ""
    },
    {
      id: 2,
      role: "Trainee",
      org: "All India Radio, Darbhanga",
      period: "Dec 2022 - Jan 2023",
      desc: "Learned broadcasting systems and signal transmission basics.",
      preview: "",
      previewType: ""
    }
  ],
  projects: [
    {
      id: 1,
      title: "PixiDocs",
      category: "tools",
      visibility: "Public",
      tech: ["JavaScript", "HTML", "CSS"],
      desc: "All-in-one browser utility suite for merging, splitting, compressing, and enhancing PDF and image files.",
      github: "https://github.com/mrajaykr/PixiDocs",
      live: "",
      preview: "",
      previewType: ""
    },
    {
      id: 2,
      title: "Student Management System",
      category: "web",
      visibility: "Public",
      tech: ["Flask", "MySQL", "HTML", "CSS", "JavaScript"],
      desc: "Full-stack student management system supporting complete CRUD operations and record search.",
      github: "https://github.com/mrajaykr/student-management-system",
      live: "",
      preview: "",
      previewType: ""
    },
    {
      id: 3,
      title: "Apna Bihar",
      category: "web",
      visibility: "Public",
      tech: ["HTML", "CSS", "JavaScript"],
      desc: "Cultural and tourism web platform featuring district-wise tourist places and cultural heritage across Bihar.",
      github: "https://github.com/mrajaykr/Apna-Bihar",
      live: "",
      preview: "",
      previewType: ""
    },
    {
      id: 4,
      title: "Plant Nursery E-commerce Website",
      category: "web",
      visibility: "Public",
      tech: ["HTML", "CSS", "JavaScript", "Firebase"],
      desc: "Plant nursery e-commerce web application with user authentication and shopping cart functionality.",
      github: "https://github.com/mrajaykr",
      live: "",
      preview: "",
      previewType: ""
    },
    {
      id: 5,
      title: "Flask User Management API",
      category: "python",
      visibility: "Public",
      tech: ["Python", "Flask", "REST API", "JSON"],
      desc: "RESTful API with user registration, authentication, and CRUD endpoints (GET, POST, PUT, DELETE).",
      github: "https://github.com/mrajaykr/Flask-User-Management-API",
      live: "",
      preview: "",
      previewType: ""
    },
    {
      id: 6,
      title: "Data Analysis on CSV",
      category: "python",
      visibility: "Public",
      tech: ["Python", "Pandas", "Matplotlib"],
      desc: "Python data analysis workflow using Pandas to analyze sales CSV data and visualize insights via charts.",
      github: "https://github.com/mrajaykr/Data-Analysis-on-CSV",
      live: "",
      preview: "",
      previewType: ""
    },
    {
      id: 7,
      title: "News Headline Web Scraper",
      category: "python",
      visibility: "Public",
      tech: ["Python", "BeautifulSoup", "Requests"],
      desc: "Automated Python scraper to extract and organize top news headlines from online sources.",
      github: "https://github.com/mrajaykr/News-Headline-Web-Scraper",
      live: "",
      preview: "",
      previewType: ""
    },
    {
      id: 8,
      title: "Sortify",
      category: "web",
      visibility: "Private",
      tech: ["JavaScript", "Web App"],
      desc: "Civic waste-management platform with role-based portals and interactive mapping.",
      github: "",
      live: "",
      preview: "",
      previewType: ""
    },
    {
      id: 9,
      title: "RehabTrack",
      category: "web",
      visibility: "Private",
      tech: ["HTML", "JavaScript"],
      desc: "Physiotherapy tracking platform for patient exercise monitoring and therapist progress graphs.",
      github: "",
      live: "",
      preview: "",
      previewType: ""
    },
    {
      id: 10,
      title: "Library Management System",
      category: "python",
      visibility: "Private",
      tech: ["Python"],
      desc: "Menu-driven Library Management System built with Python.",
      github: "",
      live: "",
      preview: "",
      previewType: ""
    },
    {
      id: 11,
      title: "Photo-Grip",
      category: "tools",
      visibility: "Public",
      tech: ["JavaScript", "HTML", "CSS"],
      desc: "Interactive browser photo utility built with JavaScript.",
      github: "https://github.com/mrajaykr/photo-grip",
      live: "",
      preview: "",
      previewType: ""
    },
    {
      id: 12,
      title: "Scroll-Driven Hero Section Animation",
      category: "tools",
      visibility: "Public",
      tech: ["JavaScript", "CSS"],
      desc: "Smooth scroll-triggered hero animation experiment.",
      github: "https://github.com/mrajaykr/Scroll-Driven-Hero-Section-Animation",
      live: "",
      preview: "",
      previewType: ""
    }
  ],
  messages: []
};

let state = loadState();
let activeProjectFilter = "all";
let quickUploadTarget = null;
let dragSrc = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : structuredClone(DEFAULT_DATA);
    if (!parsed.profile.photoTransform) {
      parsed.profile.photoTransform = { tx: 0, ty: 0, zoom: 1 };
    }
    return parsed;
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveState(skipSync = false) {
  try {
    state.savedAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (!skipSync) scheduleGitHubSync();
    return true;
  } catch (err) {
    showToast("Storage full! Use smaller image/PDF files.");
    return false;
  }
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 2600);
}

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function applyPhotoTransform(imgEl, t) {
  const { tx = 0, ty = 0, zoom = 1 } = t || {};
  imgEl.style.transform = `translate(${tx}%, ${ty}%) scale(${zoom})`;
}

/* Compress images before storing in localStorage so multiple uploads fit easily */
function processUploadedFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve({ data: "", type: "" });

    if (file.type === "application/pdf") {
      if (file.size > 1.8 * 1024 * 1024) {
        reject("PDF size should be under 1.8 MB for browser storage.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve({ data: reader.result, type: "pdf" });
      reader.onerror = () => reject("Failed to read PDF.");
      reader.readAsDataURL(file);
      return;
    }

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1100;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          resolve({ data: canvas.toDataURL("image/jpeg", 0.78), type: "image" });
        };
        img.onerror = () => reject("Invalid image file.");
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
      return;
    }

    reject("Please upload an Image or PDF file.");
  });
}

/* ================= RENDER VIEWER ================= */
function renderViewer() {
  const { profile, skills, certifications, education, internships, achievement } = state;

  document.getElementById("sidebar-name").textContent = profile.name;
  document.getElementById("sidebar-role").textContent = profile.role;

  const emailEl = document.getElementById("sidebar-email");
  emailEl.textContent = profile.email;
  emailEl.href = `mailto:${profile.email}`;

  const phoneEl = document.getElementById("sidebar-phone");
  phoneEl.textContent = profile.phone;
  phoneEl.href = `tel:${profile.phone.replace(/\s+/g, "")}`;

  document.getElementById("sidebar-location").textContent = profile.location;
  document.getElementById("social-github").href = profile.github || "#";
  document.getElementById("social-linkedin").href = profile.linkedin || "#";
  document.getElementById("social-email-btn").href = `mailto:${profile.email}`;
  document.getElementById("about-summary").textContent = profile.summary;
  document.getElementById("achievement-text").textContent = achievement;

  const photoEl = document.getElementById("profile-photo");
  const fallbackEl = document.getElementById("avatar-fallback");
  if (profile.photo) {
    photoEl.src = profile.photo;
    applyPhotoTransform(photoEl, profile.photoTransform);
    photoEl.style.display = "block";
    fallbackEl.style.display = "none";
  } else {
    photoEl.style.display = "none";
    fallbackEl.style.display = "flex";
  }

  // Skills Tiles
  document.getElementById("skills-grid").innerHTML = skills
    .map(
      (s) => `
      <div class="skill-tile">
        <div class="skill-icon-box">
          ${
            s.icon
              ? `<img src="${s.icon}" alt="${s.name}" onerror="this.outerHTML='<span class=skill-icon-text>${s.name.slice(0, 2).toUpperCase()}</span>'" />`
              : `<span class="skill-icon-text">${s.name.slice(0, 2).toUpperCase()}</span>`
          }
        </div>
        <span>${s.name}</span>
      </div>`
    )
    .join("");

  // Certifications (strictly serial order; Eye button ONLY if admin uploaded preview)
  document.getElementById("certifications-list").innerHTML = certifications
    .map(
      (c) => `
      <div class="list-card">
        <div class="list-card-left">
          <div class="panel-icon"><i data-lucide="award"></i></div>
          <div>
            <div class="list-card-title">${c.title}</div>
            <div class="list-card-sub">${c.issuer}</div>
          </div>
        </div>
        <div class="list-card-right">
          <span class="date-pill">${c.date}</span>
          ${
            c.preview
              ? `<button class="eye-btn" title="Preview Certificate" onclick="openPreview('certifications', ${c.id})">
                   <i data-lucide="eye"></i>
                 </button>`
              : ""
          }
        </div>
      </div>`
    )
    .join("");

  // Education
  document.getElementById("education-list").innerHTML = education
    .map(
      (e) => `
      <div class="list-card">
        <div class="list-card-left">
          <div class="panel-icon"><i data-lucide="graduation-cap"></i></div>
          <div>
            <div class="list-card-title">${e.degree}</div>
            <div class="list-card-sub">${e.org}</div>
          </div>
        </div>
        <div class="list-card-right">
          <span class="date-pill">${e.period}</span>
        </div>
      </div>`
    )
    .join("");

  // Internships (strictly serial order; Eye button ONLY if admin uploaded preview)
  document.getElementById("internships-list").innerHTML = internships
    .map(
      (i) => `
      <div class="list-card">
        <div class="list-card-left">
          <div class="panel-icon"><i data-lucide="briefcase"></i></div>
          <div>
            <div class="list-card-title">${i.role}</div>
            <div class="list-card-sub">${i.org}</div>
            <div class="list-card-desc">${i.desc}</div>
          </div>
        </div>
        <div class="list-card-right">
          <span class="date-pill">${i.period}</span>
          ${
            i.preview
              ? `<button class="eye-btn" title="Preview Internship Certificate" onclick="openPreview('internships', ${i.id})">
                   <i data-lucide="eye"></i>
                 </button>`
              : ""
          }
        </div>
      </div>`
    )
    .join("");

  renderProjects();
  lucide.createIcons();
}

function renderProjects() {
  const list =
    activeProjectFilter === "all"
      ? state.projects
      : state.projects.filter((p) => p.category === activeProjectFilter);

  document.getElementById("projects-grid").innerHTML = list
    .map((p) => {
      const githubUrl = p.github || p.link || "";
      const liveUrl = p.live || "";
      return `
      <article class="project-card">
        <div>
          <div class="project-top">
            <h3>${p.title}</h3>
            <span class="vis-tag ${p.visibility === "Private" ? "private" : ""}">${p.visibility}</span>
          </div>
          <p class="list-card-desc">${p.desc}</p>
          <div class="tech-row">
            ${p.tech
              .map((t) => {
                if (t.includes(":")) {
                  const [label, ...rest] = t.split(":");
                  return `<div class="tech-group-row">
                    <span class="tech-group-label">${label.trim()}:</span>
                    <span class="tech-tag">${rest.join(":").trim()}</span>
                  </div>`;
                }
                return `<span class="tech-tag">${t}</span>`;
              })
              .join("")}
          </div>
        </div>
        <div class="project-footer">
          <div class="project-links-group">
            ${
              githubUrl
                ? `<a href="${githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                     <span>GitHub</span><i data-lucide="external-link" style="width:14px;height:14px;"></i>
                   </a>`
                : ""
            }
            ${
              liveUrl
                ? `<a href="${liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                     <span>Live</span><i data-lucide="globe" style="width:14px;height:14px;"></i>
                   </a>`
                : ""
            }
            ${!githubUrl && !liveUrl ? `<span class="muted" style="font-size:0.8rem;">Private Repo</span>` : ""}
          </div>
          ${
            p.preview
              ? `<button class="eye-btn" title="Preview Project" onclick="openPreview('projects', ${p.id})">
                   <i data-lucide="eye"></i>
                 </button>`
              : ""
          }
        </div>
      </article>`;
    })
    .join("");

  lucide.createIcons();
}

/* ================= PREVIEW MODAL ================= */
window.openPreview = (collection, id) => {
  const item = state[collection].find((x) => x.id === id);
  if (!item || !item.preview) return;

  document.getElementById("preview-title").textContent = item.title || item.role;
  document.getElementById("preview-subtitle").textContent =
    item.issuer || item.org || (item.tech ? item.tech.join(", ") : "");
  document.getElementById("preview-download-btn").classList.add("hidden");

  const body = document.getElementById("preview-body");
  if (item.previewType === "pdf" || item.preview.startsWith("data:application/pdf")) {
    body.innerHTML = `<iframe src="${item.preview}" title="PDF Preview"></iframe>`;
  } else {
    body.innerHTML = `<img src="${item.preview}" alt="Preview" />`;
  }

  document.getElementById("preview-modal").classList.remove("hidden");
  lucide.createIcons();
};

document.getElementById("close-preview-modal").addEventListener("click", () => {
  document.getElementById("preview-modal").classList.add("hidden");
});

document.getElementById("preview-modal").addEventListener("click", (e) => {
  if (e.target.id === "preview-modal") {
    document.getElementById("preview-modal").classList.add("hidden");
  }
});

/* ================= ADMIN RENDER & SERIAL REORDERING ================= */
function renderAdmin() {
  const { profile, certifications, internships, projects, skills, messages } = state;

  document.getElementById("edit-name").value = profile.name;
  document.getElementById("edit-role").value = profile.role;
  document.getElementById("edit-email").value = profile.email;
  document.getElementById("edit-phone").value = profile.phone;
  document.getElementById("edit-location").value = profile.location;
  document.getElementById("edit-github").value = profile.github;
  document.getElementById("edit-linkedin").value = profile.linkedin;
  document.getElementById("edit-summary").value = profile.summary;

  const ghCfg = JSON.parse(localStorage.getItem(GH_CONFIG_KEY) || "{}");
  if (document.getElementById("gh-owner")) {
    document.getElementById("gh-owner").value = ghCfg.owner || "mrajaykr";
    document.getElementById("gh-repo").value = ghCfg.repo || "";
    document.getElementById("gh-branch").value = ghCfg.branch || "main";
    document.getElementById("gh-token").value = ghCfg.token || "";
    document.getElementById("gh-sync-status").textContent = ghCfg.token ? "Connected ✓" : "Not connected";
  }

  const t = profile.photoTransform || { tx: 0, ty: 0, zoom: 1 };
  const adminPreview = document.getElementById("admin-photo-preview");
  adminPreview.src = profile.photo || "profile.jpg";
  applyPhotoTransform(adminPreview, t);
  document.getElementById("zoom-val").textContent = `${Math.round(t.zoom * 100)}%`;

  document.getElementById("resume-file-status").textContent = profile.resumeName
    ? `Uploaded: ${profile.resumeName}`
    : "No resume PDF uploaded yet.";

  document.getElementById("msg-count").textContent = messages.length;

  const renderOrderedList = (collection, items, titleFn, subFn) =>
    items
      .map(
        (item, idx) => `
      <div class="admin-row" draggable="true" data-collection="${collection}" data-index="${idx}">
        <div class="admin-row-info">
          <span class="drag-handle" title="Drag to reorder">⋮⋮</span>
          <span class="serial-num">#${idx + 1}</span>
          <div>
            <strong>${titleFn(item)}</strong>
            ${item.preview ? `<span class="preview-badge">Preview ✓</span>` : ""}
            <div class="muted" style="font-size:0.82rem;">${subFn(item)}</div>
          </div>
        </div>
        <div class="admin-row-actions">
          <button class="mini-btn" onclick="moveItem('${collection}', ${idx}, -1)" ${idx === 0 ? "disabled" : ""} title="Move Up">↑ Up</button>
          <button class="mini-btn" onclick="moveItem('${collection}', ${idx}, 1)" ${idx === items.length - 1 ? "disabled" : ""} title="Move Down">↓ Down</button>
          <button class="mini-btn" onclick="editItem('${collection}', ${item.id})">Edit</button>
          <button class="mini-btn" onclick="triggerQuickUpload('${collection}', ${item.id})">${item.preview ? "Change Preview" : "Upload Preview"}</button>
          ${item.preview ? `<button class="mini-btn" onclick="openPreview('${collection}', ${item.id})">View</button>` : ""}
          ${item.preview ? `<button class="mini-btn danger" onclick="removePreview('${collection}', ${item.id})">Remove Preview</button>` : ""}
          <button class="mini-btn danger" onclick="deleteItem('${collection}', ${item.id})">Delete</button>
        </div>
      </div>`
      )
      .join("");

  document.getElementById("admin-certs-list").innerHTML = renderOrderedList(
    "certifications",
    certifications,
    (c) => c.title,
    (c) => `${c.issuer} • ${c.date}`
  );

  document.getElementById("admin-interns-list").innerHTML = renderOrderedList(
    "internships",
    internships,
    (i) => i.role,
    (i) => `${i.org} • ${i.period}`
  );

  document.getElementById("admin-projects-list").innerHTML = renderOrderedList(
    "projects",
    projects,
    (p) => p.title,
    (p) => `${p.visibility} • ${p.tech.join(", ")}`
  );

  document.getElementById("admin-skills-list").innerHTML = skills
    .map(
      (s, idx) => `
      <div class="admin-row" draggable="true" data-collection="skills" data-index="${idx}">
        <div class="admin-row-info">
          <span class="drag-handle" title="Drag to reorder">⋮⋮</span>
          <span class="serial-num">#${idx + 1}</span>
          <strong>${s.name}</strong>
        </div>
        <div class="admin-row-actions">
          <button class="mini-btn" onclick="moveItem('skills', ${idx}, -1)" ${idx === 0 ? "disabled" : ""}>↑</button>
          <button class="mini-btn" onclick="moveItem('skills', ${idx}, 1)" ${idx === skills.length - 1 ? "disabled" : ""}>↓</button>
          <button class="mini-btn danger" onclick="deleteItem('skills', ${s.id})">Delete</button>
        </div>
      </div>`
    )
    .join("");

  document.getElementById("admin-messages-list").innerHTML =
    messages.length === 0
      ? `<div class="panel-card muted">No visitor messages yet.</div>`
      : messages
          .map(
            (m) => `
        <div class="admin-row">
          <div>
            <strong>${m.name}</strong> <span class="muted">(${m.email}) • ${m.date}</span>
            <p style="margin-top:6px;">${m.text}</p>
          </div>
          <button class="mini-btn danger" onclick="deleteItem('messages', ${m.id})">Delete</button>
        </div>`
          )
          .join("");

  lucide.createIcons();
  initAdminDragSort();
}

function initAdminDragSort() {
  document.querySelectorAll(".admin-row[draggable='true']").forEach((row) => {
    row.addEventListener("dragstart", () => {
      dragSrc = {
        collection: row.dataset.collection,
        index: Number(row.dataset.index)
      };
      row.classList.add("dragging");
    });

    row.addEventListener("dragover", (e) => {
      if (!dragSrc || dragSrc.collection !== row.dataset.collection) return;
      e.preventDefault();
      row.classList.add("drag-over");
    });

    row.addEventListener("dragleave", () => {
      row.classList.remove("drag-over");
    });

    row.addEventListener("drop", (e) => {
      e.preventDefault();
      row.classList.remove("drag-over");
      if (!dragSrc || dragSrc.collection !== row.dataset.collection) return;

      const fromIdx = dragSrc.index;
      const toIdx = Number(row.dataset.index);
      if (fromIdx === toIdx) return;

      const arr = state[dragSrc.collection];
      const [moved] = arr.splice(fromIdx, 1);
      arr.splice(toIdx, 0, moved);

      saveState();
      renderViewer();
      renderAdmin();
      showToast("Order updated!");
    });

    row.addEventListener("dragend", () => {
      row.classList.remove("dragging");
      dragSrc = null;
    });
  });
}

window.moveItem = (collection, index, direction) => {
  const arr = state[collection];
  const target = index + direction;
  if (target < 0 || target >= arr.length) return;
  [arr[index], arr[target]] = [arr[target], arr[index]];
  saveState();
  renderViewer();
  renderAdmin();
  showToast("Order updated!");
};

window.deleteItem = (collection, id) => {
  state[collection] = state[collection].filter((x) => x.id !== id);
  saveState();
  renderViewer();
  renderAdmin();
  showToast("Item deleted");
};

window.editItem = (collection, id) => {
  const item = state[collection].find((x) => x.id === id);
  if (!item) return;

  if (collection === "certifications") {
    document.getElementById("cert-edit-id").value = item.id;
    document.getElementById("cert-title").value = item.title;
    document.getElementById("cert-issuer").value = item.issuer;
    document.getElementById("cert-date").value = item.date;
    document.getElementById("cert-form-title").textContent = "Edit Certification";
    document.getElementById("cert-submit-btn").textContent = "Update Certification";
    document.getElementById("cert-cancel-btn").classList.remove("hidden");
    document.getElementById("add-cert-form").scrollIntoView({ behavior: "smooth" });
  } else if (collection === "internships") {
    document.getElementById("intern-edit-id").value = item.id;
    document.getElementById("intern-role").value = item.role;
    document.getElementById("intern-org").value = item.org;
    document.getElementById("intern-period").value = item.period;
    document.getElementById("intern-desc").value = item.desc;
    document.getElementById("intern-form-title").textContent = "Edit Internship";
    document.getElementById("intern-submit-btn").textContent = "Update Internship";
    document.getElementById("intern-cancel-btn").classList.remove("hidden");
    document.getElementById("add-intern-form").scrollIntoView({ behavior: "smooth" });
  } else if (collection === "projects") {
    document.getElementById("proj-edit-id").value = item.id;
    document.getElementById("proj-title").value = item.title;
    document.getElementById("proj-category").value = item.category;
    document.getElementById("proj-tech").value = item.tech.some((t) => t.includes(":"))
      ? item.tech.join("\n")
      : item.tech.join(", ");
    document.getElementById("proj-visibility").value = item.visibility;
    document.getElementById("proj-github").value = item.github || item.link || "";
    document.getElementById("proj-live").value = item.live || "";
    document.getElementById("proj-desc").value = item.desc;
    document.getElementById("proj-form-title").textContent = "Edit Project";
    document.getElementById("proj-submit-btn").textContent = "Update Project";
    document.getElementById("proj-cancel-btn").classList.remove("hidden");
    document.getElementById("add-proj-form").scrollIntoView({ behavior: "smooth" });
  }
};

window.cancelEdit = (collection) => {
  if (collection === "certifications") {
    document.getElementById("add-cert-form").reset();
    document.getElementById("cert-edit-id").value = "";
    document.getElementById("cert-form-title").textContent = "Add New Certification";
    document.getElementById("cert-submit-btn").textContent = "Add Certification";
    document.getElementById("cert-cancel-btn").classList.add("hidden");
  } else if (collection === "internships") {
    document.getElementById("add-intern-form").reset();
    document.getElementById("intern-edit-id").value = "";
    document.getElementById("intern-form-title").textContent = "Add New Internship";
    document.getElementById("intern-submit-btn").textContent = "Add Internship";
    document.getElementById("intern-cancel-btn").classList.add("hidden");
  } else if (collection === "projects") {
    document.getElementById("add-proj-form").reset();
    document.getElementById("proj-edit-id").value = "";
    document.getElementById("proj-form-title").textContent = "Add New Project";
    document.getElementById("proj-submit-btn").textContent = "Add Project";
    document.getElementById("proj-cancel-btn").classList.add("hidden");
  }
};

window.removePreview = (collection, id) => {
  const item = state[collection].find((x) => x.id === id);
  if (!item) return;
  item.preview = "";
  item.previewType = "";
  saveState();
  renderViewer();
  renderAdmin();
  showToast("Preview removed");
};

window.triggerQuickUpload = (collection, id) => {
  quickUploadTarget = { collection, id };
  const input = document.getElementById("quick-upload-input");
  input.accept = collection === "projects" ? "image/*" : "image/*,application/pdf";
  input.value = "";
  input.click();
};

document.getElementById("quick-upload-input").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file || !quickUploadTarget) return;
  try {
    const result = await processUploadedFile(file);
    const item = state[quickUploadTarget.collection].find((x) => x.id === quickUploadTarget.id);
    if (item) {
      item.preview = result.data;
      item.previewType = result.type;
      if (saveState()) {
        renderViewer();
        renderAdmin();
        showToast("Preview uploaded! Viewer can now preview it.");
      }
    }
  } catch (err) {
    showToast(err);
  }
});

/* ================= DRAG-TO-ADJUST PROFILE PHOTO ================= */
const dragStage = document.getElementById("photo-drag-stage");
let isDraggingPhoto = false;
let dragStartX = 0;
let dragStartY = 0;
let startTx = 0;
let startTy = 0;

function syncPhotoTransformUI() {
  const t = state.profile.photoTransform;
  applyPhotoTransform(document.getElementById("admin-photo-preview"), t);
  applyPhotoTransform(document.getElementById("profile-photo"), t);
  document.getElementById("zoom-val").textContent = `${Math.round(t.zoom * 100)}%`;
}

dragStage.addEventListener("pointerdown", (e) => {
  isDraggingPhoto = true;
  dragStage.classList.add("dragging");
  dragStage.setPointerCapture(e.pointerId);
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  startTx = state.profile.photoTransform.tx || 0;
  startTy = state.profile.photoTransform.ty || 0;
});

dragStage.addEventListener("pointermove", (e) => {
  if (!isDraggingPhoto) return;
  const rect = dragStage.getBoundingClientRect();
  const dxPct = ((e.clientX - dragStartX) / rect.width) * 100;
  const dyPct = ((e.clientY - dragStartY) / rect.height) * 100;
  const limit = 45 * (state.profile.photoTransform.zoom || 1);

  state.profile.photoTransform.tx = Math.round(clamp(startTx + dxPct, -limit, limit) * 10) / 10;
  state.profile.photoTransform.ty = Math.round(clamp(startTy + dyPct, -limit, limit) * 10) / 10;
  syncPhotoTransformUI();
});

function stopPhotoDrag() {
  if (!isDraggingPhoto) return;
  isDraggingPhoto = false;
  dragStage.classList.remove("dragging");
  saveState();
}

dragStage.addEventListener("pointerup", stopPhotoDrag);
dragStage.addEventListener("pointercancel", stopPhotoDrag);

dragStage.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.1 : -0.1;
    adjustZoom(delta);
  },
  { passive: false }
);

function adjustZoom(delta) {
  const next = Math.round(clamp((state.profile.photoTransform.zoom || 1) + delta, 1, 2.5) * 100) / 100;
  state.profile.photoTransform.zoom = next;
  const limit = 45 * next;
  state.profile.photoTransform.tx = clamp(state.profile.photoTransform.tx || 0, -limit, limit);
  state.profile.photoTransform.ty = clamp(state.profile.photoTransform.ty || 0, -limit, limit);
  syncPhotoTransformUI();
  saveState();
}

document.getElementById("zoom-in-btn").addEventListener("click", () => adjustZoom(0.1));
document.getElementById("zoom-out-btn").addEventListener("click", () => adjustZoom(-0.1));

document.getElementById("reset-photo-pos").addEventListener("click", () => {
  state.profile.photoTransform = { tx: 0, ty: 0, zoom: 1 };
  syncPhotoTransformUI();
  saveState();
  showToast("Photo position reset!");
});

/* ================= EVENT LISTENERS ================= */
// Theme Toggle
const savedTheme = localStorage.getItem("ajay_theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);

function syncThemeIcon() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.getElementById("theme-icon").setAttribute("data-lucide", isDark ? "sun" : "moon");
  lucide.createIcons();
}
syncThemeIcon();

document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("ajay_theme", next);
  syncThemeIcon();
});

// Mobile Menu
document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("open");
});

// Active Nav highlight & Home scroll-to-top
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    document.getElementById("nav-links").classList.remove("open");

    if (link.dataset.section === "home") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
});

// Resume Preview Modal + Optional Download
document.getElementById("view-resume-btn").addEventListener("click", () => {
  if (!state.profile.resumeData) {
    showToast("Upload your Resume PDF in Admin Panel first!");
    return;
  }
  document.getElementById("preview-title").textContent = `${state.profile.name} — Resume`;
  document.getElementById("preview-subtitle").textContent = state.profile.resumeName || "Resume.pdf";
  document.getElementById("preview-body").innerHTML =
    `<iframe src="${state.profile.resumeData}" title="Resume Preview"></iframe>`;

  const dlBtn = document.getElementById("preview-download-btn");
  dlBtn.href = state.profile.resumeData;
  dlBtn.download = state.profile.resumeName || "Ajay_Kumar_Resume.pdf";
  dlBtn.classList.remove("hidden");

  document.getElementById("preview-modal").classList.remove("hidden");
  lucide.createIcons();
});

// Project Filters
document.querySelectorAll(".filter-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeProjectFilter = btn.dataset.filter;
    renderProjects();
  });
});

// Contact Form
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  state.messages.unshift({
    id: Date.now(),
    name: document.getElementById("msg-name").value.trim(),
    email: document.getElementById("msg-email").value.trim(),
    text: document.getElementById("msg-text").value.trim(),
    date: new Date().toLocaleDateString("en-IN")
  });
  saveState(true); // Visitor message stays local unless backend/Web3Forms is added
  e.target.reset();
  document.getElementById("contact-status").textContent = "Message sent successfully!";
  setTimeout(() => (document.getElementById("contact-status").textContent = ""), 3000);
});

// Admin Login & Switch
const loginModal = document.getElementById("admin-login-modal");
const viewerApp = document.getElementById("viewer-app");
const adminApp = document.getElementById("admin-app");

document.getElementById("open-admin-btn").addEventListener("click", () => {
  document.getElementById("login-error").textContent = "";
  document.getElementById("admin-pass-input").value = "";
  loginModal.classList.remove("hidden");
});

document.getElementById("close-login-modal").addEventListener("click", () => {
  loginModal.classList.add("hidden");
});

document.getElementById("admin-login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (document.getElementById("admin-pass-input").value === state.passcode) {
    loginModal.classList.add("hidden");
    viewerApp.classList.add("hidden");
    adminApp.classList.remove("hidden");
    renderAdmin();
  } else {
    document.getElementById("login-error").textContent = "Incorrect passcode.";
  }
});

document.getElementById("exit-admin-btn").addEventListener("click", () => {
  adminApp.classList.add("hidden");
  viewerApp.classList.remove("hidden");
  renderViewer();
});

// Admin Tabs
document.querySelectorAll(".admin-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".admin-tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".admin-section").forEach((s) => s.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
  });
});

// Profile Photo Upload
document.getElementById("edit-photo-file").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const res = await processUploadedFile(file);
    state.profile.photo = res.data;
    state.profile.photoTransform = { tx: 0, ty: 0, zoom: 1 };
    if (saveState()) {
      renderViewer();
      renderAdmin();
      showToast("Profile photo updated!");
    }
  } catch (err) {
    showToast(err);
  }
});

document.getElementById("edit-resume-file").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const res = await processUploadedFile(file);
    state.profile.resumeData = res.data;
    state.profile.resumeName = file.name;
    if (saveState()) {
      renderAdmin();
      showToast("Resume PDF uploaded!");
    }
  } catch (err) {
    showToast(err);
  }
});

document.getElementById("admin-profile-form").addEventListener("submit", (e) => {
  e.preventDefault();
  state.profile.name = document.getElementById("edit-name").value.trim();
  state.profile.role = document.getElementById("edit-role").value.trim();
  state.profile.email = document.getElementById("edit-email").value.trim();
  state.profile.phone = document.getElementById("edit-phone").value.trim();
  state.profile.location = document.getElementById("edit-location").value.trim();
  state.profile.github = document.getElementById("edit-github").value.trim();
  state.profile.linkedin = document.getElementById("edit-linkedin").value.trim();
  state.profile.summary = document.getElementById("edit-summary").value.trim();
  saveState();
  renderViewer();
  showToast("Profile saved!");
});

// Add / Update Certification
document.getElementById("add-cert-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = Number(document.getElementById("cert-edit-id").value);
  const file = document.getElementById("cert-file").files[0];
  try {
    const uploaded = await processUploadedFile(file);
    if (editId) {
      const item = state.certifications.find((c) => c.id === editId);
      if (item) {
        item.title = document.getElementById("cert-title").value.trim();
        item.issuer = document.getElementById("cert-issuer").value.trim();
        item.date = document.getElementById("cert-date").value.trim();
        if (uploaded.data) {
          item.preview = uploaded.data;
          item.previewType = uploaded.type;
        }
      }
    } else {
      state.certifications.push({
        id: Date.now(),
        title: document.getElementById("cert-title").value.trim(),
        issuer: document.getElementById("cert-issuer").value.trim(),
        date: document.getElementById("cert-date").value.trim(),
        preview: uploaded.data,
        previewType: uploaded.type
      });
    }
    if (saveState()) {
      cancelEdit("certifications");
      renderViewer();
      renderAdmin();
      showToast(editId ? "Certification updated!" : "Certification added!");
    }
  } catch (err) {
    showToast(err);
  }
});

// Add / Update Internship
document.getElementById("add-intern-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = Number(document.getElementById("intern-edit-id").value);
  const file = document.getElementById("intern-file").files[0];
  try {
    const uploaded = await processUploadedFile(file);
    if (editId) {
      const item = state.internships.find((i) => i.id === editId);
      if (item) {
        item.role = document.getElementById("intern-role").value.trim();
        item.org = document.getElementById("intern-org").value.trim();
        item.period = document.getElementById("intern-period").value.trim();
        item.desc = document.getElementById("intern-desc").value.trim();
        if (uploaded.data) {
          item.preview = uploaded.data;
          item.previewType = uploaded.type;
        }
      }
    } else {
      state.internships.push({
        id: Date.now(),
        role: document.getElementById("intern-role").value.trim(),
        org: document.getElementById("intern-org").value.trim(),
        period: document.getElementById("intern-period").value.trim(),
        desc: document.getElementById("intern-desc").value.trim(),
        preview: uploaded.data,
        previewType: uploaded.type
      });
    }
    if (saveState()) {
      cancelEdit("internships");
      renderViewer();
      renderAdmin();
      showToast(editId ? "Internship updated!" : "Internship added!");
    }
  } catch (err) {
    showToast(err);
  }
});

// Add / Update Project
document.getElementById("add-proj-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = Number(document.getElementById("proj-edit-id").value);
  const file = document.getElementById("proj-file").files[0];
  try {
    const uploaded = await processUploadedFile(file);
    const rawTech = document.getElementById("proj-tech").value.trim();
    const parsedTech =
      rawTech.includes("\n") || rawTech.includes(":")
        ? rawTech.split("\n").map((t) => t.trim()).filter(Boolean)
        : rawTech.split(",").map((t) => t.trim()).filter(Boolean);

    const payload = {
      title: document.getElementById("proj-title").value.trim(),
      category: document.getElementById("proj-category").value,
      tech: parsedTech,
      visibility: document.getElementById("proj-visibility").value,
      github: document.getElementById("proj-github").value.trim(),
      live: document.getElementById("proj-live").value.trim(),
      desc: document.getElementById("proj-desc").value.trim()
    };

    if (editId) {
      const item = state.projects.find((p) => p.id === editId);
      if (item) {
        Object.assign(item, payload);
        delete item.link;
        if (uploaded.data) {
          item.preview = uploaded.data;
          item.previewType = uploaded.type;
        }
      }
    } else {
      state.projects.push({
        id: Date.now(),
        ...payload,
        preview: uploaded.data,
        previewType: uploaded.type
      });
    }
    if (saveState()) {
      cancelEdit("projects");
      renderViewer();
      renderAdmin();
      showToast(editId ? "Project updated!" : "Project added!");
    }
  } catch (err) {
    showToast(err);
  }
});

// Add Skill
document.getElementById("add-skill-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("skill-name").value.trim();
  const customIcon = document.getElementById("skill-icon").value.trim();
  const autoIcon = DEVICON_MAP[name.toLowerCase()] || "";
  state.skills.push({ id: Date.now(), name, icon: customIcon || autoIcon });
  saveState();
  e.target.reset();
  renderViewer();
  renderAdmin();
  showToast("Skill added!");
});

// Settings
document.getElementById("change-pass-form").addEventListener("submit", (e) => {
  e.preventDefault();
  state.passcode = document.getElementById("new-passcode").value.trim();
  saveState();
  e.target.reset();
  showToast("Passcode updated!");
});

document.getElementById("reset-data-btn").addEventListener("click", () => {
  if (confirm("Reset all portfolio data back to default?")) {
    state = structuredClone(DEFAULT_DATA);
    saveState();
    renderViewer();
    renderAdmin();
    showToast("Reset complete!");
  }
});

/* ================= GITHUB AUTO-SYNC ================= */
function scheduleGitHubSync() {
  const cfg = JSON.parse(localStorage.getItem(GH_CONFIG_KEY) || "null");
  if (!cfg || !cfg.owner || !cfg.repo || !cfg.token) return;

  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => pushDataToGitHub(cfg), 1500);
}

async function pushDataToGitHub(cfg) {
  const statusEl = document.getElementById("gh-sync-status");
  if (statusEl) statusEl.textContent = "Syncing to GitHub...";

  const apiUrl = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/data.json`;
  const headers = {
    Authorization: `Bearer ${cfg.token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json"
  };

  try {
    let sha = undefined;
    const getRes = await fetch(`${apiUrl}?ref=${cfg.branch}`, { headers });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    }

    const jsonStr = JSON.stringify(state, null, 2);
    const base64Content = btoa(unescape(encodeURIComponent(jsonStr)));

    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message: "Update portfolio data via Admin CMS",
        content: base64Content,
        branch: cfg.branch,
        ...(sha ? { sha } : {})
      })
    });

    if (!putRes.ok) {
      const errData = await putRes.json();
      throw new Error(errData.message || "GitHub sync failed");
    }

    if (statusEl) statusEl.textContent = "Synced to GitHub ✓";
    showToast("Auto-synced to GitHub! Live in ~30s.");
  } catch (err) {
    if (statusEl) statusEl.textContent = `Sync error: ${err.message}`;
    showToast(`GitHub sync failed: ${err.message}`);
  }
}

document.getElementById("gh-sync-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const cfg = {
    owner: document.getElementById("gh-owner").value.trim(),
    repo: document.getElementById("gh-repo").value.trim(),
    branch: document.getElementById("gh-branch").value.trim() || "main",
    token: document.getElementById("gh-token").value.trim()
  };
  localStorage.setItem(GH_CONFIG_KEY, JSON.stringify(cfg));
  showToast("GitHub connected! Syncing current data...");
  pushDataToGitHub(cfg);
});

// Init: Live site par data.json se auto-load karega
async function initApp() {
  try {
    const res = await fetch(`data.json?v=${Date.now()}`);
    if (res.ok) {
      const remoteData = await res.json();
      const localSavedAt = state.savedAt || 0;
      const remoteSavedAt = remoteData.savedAt || 0;

      if (!localStorage.getItem(STORAGE_KEY) || remoteSavedAt >= localSavedAt) {
        state = remoteData;
        if (!state.profile.photoTransform) {
          state.profile.photoTransform = { tx: 0, ty: 0, zoom: 1 };
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    }
  } catch {
    // Fallback to localStorage / DEFAULT_DATA
  }
  renderViewer();
}

initApp();
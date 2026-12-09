/* ==========================================================
   Prasanna B - Portfolio script
   ========================================================== */
(() => {
  "use strict";

  /* ---------------- Content ---------------- */
  const PROJECTS = [
    {
      title: "Sonix: Voice Workflow Assistant",
      cats: ["App"],
      kind: "Desktop app",
      img: "assets/projects/sonix.jpg",
      alt: "Sonix Voice Assistant landing page",
      stack: "Tauri 2 · React 19 · Rust · whisper.cpp · llama.cpp",
      flow: "A voice assistant that listens for a wake word, converts speech to text, detects intent and automates Windows tasks.",
      points: ["Built the Rust/Tauri backend: GPU speech-to-text (Vulkan), a Windows OCR screen-analysis pipeline and intent parsing.", "Added an offline Qwen2.5 model via llama.cpp and the React overlay UI; shipped Windows installer releases (v0.2 to v0.3.1)."],
      link: "https://github.com/prasanna-b007/voice-workflow-assistant",
    },
    {
      title: "Placify AI",
      cats: ["Web"],
      kind: "Team project · IJSREM paper, Oct 2026",
      img: "assets/projects/placify.jpg",
      alt: "Placify sign-in page: a steady place to prepare for your first software job",
      stack: "React · TypeScript · Express · Prisma · FastAPI · Docker",
      flow: "Students code in an arena, a sandbox runs it, and results feed an ML readiness score and a RAG mentor.",
      points: ["Built the self-hosted Docker sandbox code runner for all languages, and hardened the JWT auth and API client.", "Trained the readiness model from the Prisma database, expanded the problem bank to 60 problems and overhauled the UI."],
      link: "https://github.com/MONISH581/Placify-AI",
      live: "https://placify-ai-pds2.onrender.com",
    },
    {
      title: "AREE",
      cats: ["Web"],
      kind: "Team project · Smart India Hackathon",
      img: "assets/projects/aree.jpg",
      alt: "AREE environmental command centre dashboard",
      stack: "Python · FastAPI · Next.js · Vercel",
      flow: "Live weather, fire and air-quality feeds drive a ventilation forecast; risk is mapped to rules and shown on a dashboard.",
      points: ["Built the Next.js dashboard (theming, reports, outlook workspace) and the FastAPI routes that feed it.", "Relayed the live CPCB pollutant feed through a Vercel serverless function, with WAQI as the fallback source."],
      link: "https://github.com/jeyamoorthi/AREE",
      live: "https://aree.vercel.app",
    },
    {
      title: "Fit4All: Sports Talent Assessment",
      cats: ["App"],
      kind: "Team project · Android",
      img: "assets/projects/sports.jpg",
      alt: "Fit4All athlete app screens: the registration form with personal, location and sport details, and the OTP verification step",
      stack: "Kotlin · Jetpack Compose · MediaPipe · FastAPI · React",
      flow: "An athlete records a test, an on-device pose model scores reps and jumps, the server re-verifies it and officials review it.",
      points: ["Built the server-side verification and anti-cheat checks in FastAPI that re-score every submission before it counts.", "Built the officials' React dashboard for submission review and redesigned the athlete app UI in Jetpack Compose."],
      link: "https://github.com/prasanna-b007/Fit4All",
    },
    {
      title: "SEO Audit",
      cats: ["Web"],
      kind: "Web app",
      img: "assets/projects/seo.jpg",
      alt: "SEO Audit home page: see what a search engine sees on your page",
      flow: "A URL is fetched with Axios or headless Puppeteer, six analyzers score the page, and each issue is matched to a fix ranked by priority.",
      points: ["Built the crawler (Axios with a headless Puppeteer fallback), Cheerio extractors and six weighted analyzers that score a page out of 100.", "Wrote a 13-rule recommendation engine that ranks fixes, with MongoDB report history, PDF export and side-by-side site comparison."],
      stack: "React · Node.js · Express · MongoDB",
      link: "https://github.com/prasanna-b007/SEO",
    },
    {
      title: "Health-Bot",
      cats: ["App"],
      kind: "Mobile app",
      img: "assets/projects/healthbot.jpg",
      alt: "Health-Bot screens: home with recent checks, a moderate-risk result with the closest match, and the care plan",
      flow: "Symptoms typed into a Flutter chat go to a Rasa triage engine that ranks likely conditions, scores the risk and points to nearby hospitals.",
      points: ["Built the Python triage engine: Naive Bayes ranking with prevalence priors, comorbidity risk scoring and negation-aware emergency detection.", "Built the Flutter app with an offline red-flag fallback and hospital search; added a FastAPI service, Docker deployment and 36 test cases."],
      stack: "Flutter · Rasa · Python",
      link: "https://github.com/prasanna-b007/Health-Bot",
    },
    {
      title: "Lifora",
      cats: ["App"],
      kind: "Team project · Mobile app · Wearable",
      img: "assets/projects/lifora.jpg",
      alt: "Lifora screens: home with the SOS button, an active alert falling back through the delivery layers, and the delivered alert details",
      flow: "An SOS from the app or wearable builds a GPS-tagged alert, escalates through three delivery layers and reaches contacts by Telegram and email.",
      points: ["Built the Flutter app with Provider and Hive: SOS button, a live three-layer escalation view, emergency contacts and offline alert history.", "Designed a swappable device-connection layer with a virtual wearable for testing, plus the GPS alert-packet builder and live map card."],
      stack: "Flutter · Node.js · Express · BLE",
      link: "https://github.com/prasanna-b007/Lifora",
    },
    {
      title: "Prompt Craft AI",
      cats: ["Web"],
      kind: "Team project · IJRPR paper, Apr 2026",
      img: "assets/projects/promptcraft.jpg",
      alt: "Prompt Craft AI home screen with an app idea typed into the prompt bar",
      flow: "A plain-language idea goes to Gemini through Puter.js, which returns the project files as JSON plus a live preview rendered in the browser.",
      points: ["Streams code generation from Gemini, with a strict JSON prompt and a parser that recovers the full file tree from the reply.", "Puter.js sign-in and saved project history, a live iframe preview and one-click zip export of the generated codebase."],
      stack: "React · TypeScript · Gemini · Puter.js",
      link: "https://github.com/MONISH581/PromptCraft-Vibe-Coder-",
      live: "https://architectai-plfulbmey-monishs-projects-e702aa3f.vercel.app/",
    },
    {
      title: "Internal Mark Entry System",
      cats: ["Web"],
      kind: "Web app · IJRPR paper, Nov 2025",
      img: "assets/projects/marks.jpg",
      alt: "Internal Mark Entry System: faculty mark entry grid with IAT marks and calculated totals for a class",
      flow: "Faculty enter IAT, assignment and attendance marks, admins open and close entry windows, and advisors, HODs and students see the reports.",
      points: ["Built the Express and PostgreSQL backend for five roles, with bcrypt login, transactional mark updates and database limits on every assessment.", "Built role-based React dashboards: HOD staff allocation, admin entry windows, Recharts analytics and PDF class reports with risk bands."],
      stack: "React · Node.js · Express · PostgreSQL",
    },
    {
      title: "Peer Code Review Portal",
      cats: ["Web"],
      kind: "Web app",
      img: "assets/projects/peer.jpg",
      alt: "Peer Code Review Portal: a Python submission with line-by-line peer reviews and ratings",
      flow: "Developers submit code, the server scores complexity and similarity, Groq's Llama 3.3 adds suggestions, and peers review for reputation.",
      points: ["Built the Express and MongoDB backend with versioned submissions, embedded reviews, three user roles, text search and a streamed admin export.", "Added Groq Llama 3.3 reviews and explanations, similarity checks, complexity reports and a reputation-ranked leaderboard."],
      stack: "Node.js · Express · MongoDB · Groq",
    },
  ];

  // Skills, and the projects each one was used in (drives the Skills section)
  const SKILL_GROUPS = [
    ["Languages", ["Python", "JavaScript", "TypeScript", "Kotlin", "Dart", "Rust", "SQL"]],
    ["Web", ["React", "Next.js", "Node.js", "Express", "FastAPI", "Tailwind CSS"]],
    ["AI", ["LLM apps", "RAG", "Gemini API", "MediaPipe", "Rasa"]],
    ["Mobile and desktop", ["React Native", "Flutter", "Jetpack Compose", "Tauri"]],
    ["Data", ["PostgreSQL", "MongoDB", "Prisma", "Firebase"]],
  ];
  const USED_IN = [
    ["Sonix", ["Rust", "React", "Tauri"]],
    ["Placify AI", ["Python", "TypeScript", "SQL", "React", "Node.js", "Express", "FastAPI", "LLM apps", "RAG", "Gemini API", "Prisma"]],
    ["AREE", ["Python", "React", "Next.js", "FastAPI"]],
    ["Fit4All: Sports Talent Assessment", ["Python", "Kotlin", "SQL", "React", "FastAPI", "MediaPipe", "Jetpack Compose", "PostgreSQL", "Firebase"]],
    ["SEO Audit", ["JavaScript", "React", "Node.js", "Express", "MongoDB"]],
    ["Health-Bot", ["Python", "Dart", "Rasa", "Flutter"]],
    ["Lifora", ["JavaScript", "Dart", "Node.js", "Express", "Flutter"]],
    ["Prompt Craft AI", ["TypeScript", "React", "LLM apps", "Gemini API"]],
    ["Internal Mark Entry System", ["JavaScript", "SQL", "React", "Node.js", "Express", "PostgreSQL"]],
    ["Peer Code Review Portal", ["JavaScript", "Node.js", "Express", "LLM apps", "MongoDB"]],
    ["AZUO Technologies (freelance)", ["TypeScript", "JavaScript", "React", "React Native", "Next.js", "Tailwind CSS", "PostgreSQL", "Prisma"]],
    ["Ardortec website (freelance)", ["JavaScript", "React", "Tailwind CSS", "Firebase"]],
  ];

  // Journey, oldest first. k = "YYYY-MM" (or just "YYYY" when the month isn't known);
  // m: true marks a milestone (big card), the rest are events shown as small chips.
  const JOURNEY = [
    { k: "2024-09", d: "2024 - 2028", t: "B.E. Computer Science and Engineering", s: "Sri Shakthi Institute of Engineering and Technology · CGPA 8.39 / 10", type: "Education", m: true },
    { k: "2024-09", d: "Sep 2024", t: "Python Engineer", s: "Mimo", type: "Certificate" },
    { k: "2025-02", d: "Feb 2025", t: "Python Programming Workshop", s: "Pragyan, NIT Trichy", type: "Workshop" },
    { k: "2025-03", d: "Mar 2025", t: "Dual Debug", s: "KALAM 2025, Sri Shakthi Institute", type: "Contest" },
    { k: "2025-10", d: "Oct 2025", t: "The Complete Python Masterclass", s: "Udemy", type: "Certificate" },
    { k: "2025-10", d: "Oct 2025", t: "Tamil Nadu Global Startup Summit", s: "Coimbatore", type: "Event" },
    { k: "2025-11", d: "Nov 2025", t: "Internal Mark Entry System published", s: "International Journal of Research Publication and Reviews, Vol. 6, Issue 11", type: "Paper", m: true },
    { k: "2026-01", d: "Jan 2026", t: "NVIDIA RTX AI PC Day", s: "Coimbatore", type: "Event" },
    { k: "2026-01", d: "Jan 2026", t: "Ti-Forge 24-hr Hackathon", s: "Rajalakshmi Engineering College, Chennai", type: "Hackathon" },
    { k: "2026-03", d: "Mar 2026", t: "Yuvaa AI Stack Challenge '26", s: "SRIT, Coimbatore", type: "Hackathon" },
    { k: "2026-04", d: "Apr 2026", t: "Tensor '26", s: "SRM, Trichy", type: "Hackathon" },
    { k: "2026-04", d: "Apr 2026", t: "Prompt Craft AI published", s: "International Journal of Research Publication and Reviews, Vol. 7, Issue 4", type: "Paper", m: true },
    { k: "2026", d: "2026", t: "Freelance work for AZUO Technologies", s: "Offline-first mobile app · company website and two product landing pages · multi-tenant app for knitting mills", type: "Freelance", m: true },
    { k: "2026", d: "2026", t: "Freelance website for Ardortec", s: "Company site for a desktop-publishing and design agency · React, Tailwind CSS, EmailJS, Firebase Hosting", type: "Freelance", m: true },
    { k: "2026", d: "2026", t: "Compass Crew AI Innovation Challenge", s: "Compass Crew", type: "Hackathon" },
    { k: "2026-07", d: "Jul 2026", t: "Prompt Engineering for Everyone", s: "IBM, CognitiveClass.ai", type: "Certificate" },
    { k: "2026-08", d: "Aug 2026", t: "IdeaForge, Buildathon 2026", s: "TechVerse Solutions", type: "Hackathon" },
    { k: "2026-08", d: "Aug 2026", t: "Top Performer, SIH Internal Hackathon", s: "Sri Shakthi Institute of Engineering and Technology", type: "Award", m: true },
    { k: "2026-08", d: "Aug - Dec 2026", t: "Software Development Engineer Intern", s: "Sustain World Pvt. Ltd. · 138 commits across data collection, emission calculation and analytics · React, FastAPI, PostgreSQL", type: "Work", m: true },
    { k: "2026-09", d: "Sep 2026", t: "Vivekananda Innovation Hackathon 2026", s: "DTU, New Delhi", type: "Hackathon" },
    { k: "2026-09", d: "Sep 2026", t: "Avartan Sustainability Ideathon", s: "IIT Gandhinagar", type: "Hackathon" },
    { k: "2026-09", d: "Sep 2026", t: "Hackday 1.0", s: "Decodep", type: "Hackathon" },
    { k: "2026-09", d: "Sep 2026", t: "TechSprint", s: "Cummins College of Engineering, Pune", type: "Hackathon" },
    { k: "2026-09", d: "Sep 2026", t: "Py-Quest: Python Intermediate Challenge", s: "RankUp", type: "Contest" },
    { k: "2026-10", d: "Oct 2026", t: "Placify AI published", s: "IJSREM, Vol. 10, Issue 10 · DOI 10.55041/IJSREM67998", type: "Paper", m: true },
  ];

  // The chapters the Journey is told in; each picks its entries from JOURNEY.
  const CHAPTERS = [
    { yr: "2024", name: "The start", range: "Sep 2024 · first semester", rail: "2024", pick: (e) => e.k.startsWith("2024") },
    { yr: "2025", name: "Learning by building", range: "Feb - Nov 2025", rail: "2025", pick: (e) => e.k.startsWith("2025") },
    { yr: "2026", name: "Competing and publishing", range: "Jan - Jul 2026 · plus freelance work", rail: "2026 · H1", pick: (e) => e.k === "2026" || (e.k >= "2026-01" && e.k <= "2026-07") },
    { yr: "2026", name: "Shipping at work", range: "Aug - Dec 2026", rail: "2026 · H2", pick: (e) => e.k >= "2026-08" },
  ];
  const TYPE_COLOR = { Work: "#ff6b2c", Freelance: "#ffa064", Paper: "#f3d2b8", Award: "#ffd166", Hackathon: "#ff5d73", Contest: "#f0b27a", Event: "#d9a493", Workshop: "#d9a493", Certificate: "#c9b3a5", Education: "#f6eee7" };


  /* ---------------- Helpers ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  /* ---------------- Intro: a short loading screen, then the hero animation ---------------- */
  const start = () => {
    document.body.classList.add("is-ready");
    setTimeout(() => document.body.classList.add("is-settled"), reducedMotion ? 0 : 2800);
  };
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const fontsOrTimeout = Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1500))]);
  const loader = $("#loader");
  if (reducedMotion || !loader) {
    if (loader) loader.classList.add("done");
    fontsOrTimeout.then(start);
  } else {
    const countEl = $("#loader-count");
    const barEl = $("#loader-bar");
    const LOADER_MS = 1000;
    let fontsDone = false;
    fontsOrTimeout.then(() => { fontsDone = true; });
    const t0 = performance.now();
    const tick = (now) => {
      let k = clamp((now - t0) / LOADER_MS, 0, 1);
      if (!fontsDone) k = Math.min(k, 0.9); // hold at 90% until the fonts are in
      const eased = 1 - Math.pow(1 - k, 3);
      countEl.textContent = String(Math.round(eased * 100));
      barEl.style.transform = `scaleX(${eased.toFixed(3)})`;
      if (k < 1) { requestAnimationFrame(tick); return; }
      loader.classList.add("done");
      start();
    };
    requestAnimationFrame(tick);
  }

  /* Portrait fallback when assets/portrait.jpg is missing */
  const portrait = $("#portrait");
  const pImg = $("img", portrait);
  const noPhoto = () => portrait.classList.add("no-photo");
  if (pImg.complete && pImg.naturalWidth === 0) noPhoto();
  pImg.addEventListener("error", noPhoto);

  /* Phones: the photo ends just under the top of the name, so there is no empty gap between them */
  const heroEl = $(".hero");
  const heroName = $(".hero-name");
  const fitPortrait = () => {
    if (!matchMedia("(max-width: 720px)").matches) return portrait.style.removeProperty("--pb");
    const gap = heroEl.clientHeight - heroName.offsetTop - heroName.offsetHeight * 0.35;
    portrait.style.setProperty("--pb", `${Math.max(0, Math.round(gap))}px`);
  };
  fitPortrait();
  addEventListener("resize", fitPortrait);
  document.fonts?.ready.then(fitPortrait);

  /* ---------------- Nav ---------------- */
  const nav = $("#nav");
  const burger = $(".nav-burger");
  const menu = $("#mobile-menu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMenu(menu.hidden));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  menu.addEventListener("click", (e) => { if (e.target === menu) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });

  const navLinks = $$(".nav-link");
  const sectionObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  ["about", "work", "skills", "journey", "contact"].forEach((id) => sectionObs.observe(document.getElementById(id)));

  /* ---------------- Render content ---------------- */
  const stage = $("#stage");
  stage.innerHTML = PROJECTS.map(
    (p) => `
    <article class="card spot" data-cats="${p.cats.join(" ")}">
      ${p.img
        ? `<figure class="card-shot" style="--shot:url('${p.img}')"><img src="${p.img}" alt="${esc(p.alt)}" loading="lazy" /></figure>`
        : `<ol class="card-shot card-steps">${p.steps.map((st) => `<li>${esc(st)}</li>`).join("")}</ol>`}
      <div class="card-body">
        <p class="card-meta">${esc(p.kind)}</p>
        <h3>${esc(p.title)}</h3>
        ${p.flow ? `<p class="card-flow"><b>How it works:</b> ${esc(p.flow)}</p>` : ""}
        ${p.points ? `<ul class="card-points">${p.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>` : `<p class="card-desc">${esc(p.desc)}</p>`}
        <p class="card-stack">${esc(p.stack)}</p>
        ${p.link || p.live ? `<div class="card-links">${p.live ? `<a class="card-link card-live" href="${p.live}" target="_blank" rel="noopener">Live site &nearr;</a>` : ""}${p.link ? `<a class="card-link" href="${p.link}" target="_blank" rel="noopener">Code on GitHub &nearr;</a>` : ""}</div>` : ""}
      </div>
    </article>`
  ).join("");
  const allCards = $$(".card", stage);

  /* Sites on Render's free plan sleep when idle and take ~40 s to start.
     Wake them quietly in the background so they are ready when a visitor clicks "Live site". */
  const wakeSleepy = () =>
    PROJECTS.filter((p) => p.live && p.live.includes(".onrender.com")).forEach((p) =>
      fetch(p.live, { mode: "no-cors", cache: "no-store" }).catch(() => {})
    );
  setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(wakeSleepy) : wakeSleepy()), 2500);
  let cards = allCards; // the cards the current filter shows

  /* Project filter: All / App / Web */
  const FILTERS = ["All", "App", "Web"];
  const filterBox = $("#work-filters");
  const workNote = $(".work-note");
  const countFor = (f) => (f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.cats.includes(f)).length);
  filterBox.innerHTML = FILTERS.map(
    (f, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-f="${f}">${f}<span>${countFor(f)}</span></button>`
  ).join("");

  /* Skills, both ways: pick a skill to see its projects, or a project to see its skills */
  const countOf = (skill) => USED_IN.filter(([, uses]) => uses.includes(skill)).length;
  $("#sk-groups").innerHTML = SKILL_GROUPS.map(
    ([group, items]) => `<div class="sk-group"><h3>${esc(group)}</h3><div class="sk-items">${items
      .map((it) => `<button type="button" class="sk-btn" data-skill="${esc(it)}" aria-pressed="false">${esc(it)}<sup>${countOf(it)}</sup></button>`)
      .join("")}</div></div>`
  ).join("");
  $("#sk-projects").innerHTML = USED_IN.map(
    ([name], i) => `<li><button type="button" class="sk-proj" data-i="${i}" aria-pressed="false">${esc(name)}</button></li>`
  ).join("");
  const skBtns = $$(".sk-btn");
  const skProjs = $$(".sk-proj");
  const skTitle = $("#sk-title");
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  const selectSkill = (skill) => {
    skBtns.forEach((b) => {
      const on = b.dataset.skill === skill;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    skProjs.forEach((b, i) => {
      b.classList.toggle("on", USED_IN[i][1].includes(skill));
      b.classList.remove("picked");
      b.setAttribute("aria-pressed", "false");
    });
    skTitle.innerHTML = `${esc(skill)} <span>used in ${plural(countOf(skill), "project")}</span>`;
  };

  const selectProject = (i) => {
    const [name, uses] = USED_IN[i];
    skBtns.forEach((b) => {
      b.classList.toggle("active", uses.includes(b.dataset.skill));
      b.setAttribute("aria-pressed", "false");
    });
    skProjs.forEach((b, j) => {
      b.classList.toggle("on", j === i);
      b.classList.toggle("picked", j === i);
      b.setAttribute("aria-pressed", String(j === i));
    });
    skTitle.innerHTML = `${esc(name)} <span>uses ${plural(uses.length, "skill")}</span>`;
  };

  const bindPick = (el, fn) => {
    el.addEventListener("click", fn);
    el.addEventListener("focus", fn);
    if (finePointer) el.addEventListener("mouseenter", fn);
  };
  skBtns.forEach((b) => bindPick(b, () => selectSkill(b.dataset.skill)));
  skProjs.forEach((b) => bindPick(b, () => selectProject(Number(b.dataset.i))));
  selectSkill("React");

  /* ---------------- Journey: chapters that slide sideways while the page scrolls ---------------- */
  const chSec = $("#chapters");
  const chTrack = $("#ch-track");
  const chN = CHAPTERS.length;
  chTrack.innerHTML = CHAPTERS.map((c, i) => {
    const evs = JOURNEY.filter(c.pick);
    const ms = evs.filter((e) => e.m);
    const mi = evs.filter((e) => !e.m);
    return `<article class="ch-panel" aria-label="Chapter ${i + 1}: ${esc(c.yr)}, ${esc(c.name)}">
      <div class="ch-left">
        <p class="ch-num">Chapter <b>0${i + 1}</b> / 0${chN} · ${evs.length} entries</p>
        <p class="ch-yr" aria-hidden="true">${esc(c.yr)}</p>
        <h3 class="ch-name">${esc(c.name)}</h3>
        <p class="ch-range">${esc(c.range)}</p>
      </div>
      <div class="ch-right">
        ${ms.map((e) => `<div class="ch-ms spot" style="--c:${TYPE_COLOR[e.type]}"><p class="ch-meta"><span class="ch-when">${esc(e.d)}</span><span class="ch-pill">${esc(e.type)}</span></p><h4>${esc(e.t)}</h4><p class="ch-sub">${esc(e.s)}</p></div>`).join("")}
        ${mi.length ? `<p class="ch-also">Also this chapter</p><ul class="ch-chips">${mi.map((e) => `<li style="--c:${TYPE_COLOR[e.type]}"><i></i><div>${esc(e.t)}<small>${esc(e.type)} · ${esc(e.d)} · ${esc(e.s)}</small></div></li>`).join("")}</ul>` : ""}
      </div>
    </article>`;
  }).join("");
  $("#ch-stops").innerHTML = CHAPTERS.map((c, i) => `<button type="button" data-i="${i}" aria-label="Go to chapter ${i + 1}, ${esc(c.rail)}"><span>${esc(c.rail)}</span></button>`).join("");
  const chPanels = $$(".ch-panel", chTrack);
  const chYears = chPanels.map((pl) => $(".ch-yr", pl));
  const chDots = $$("#ch-stops button");
  const chFill = $("#ch-fill");
  const chStacked = () => innerWidth <= 860;
  let chTicking = false;
  const chUpdate = () => {
    chTicking = false;
    if (chStacked()) return;
    const r = chSec.getBoundingClientRect();
    const p = clamp(-r.top / (chSec.offsetHeight - innerHeight), 0, 1);
    const pos = p * (chN - 1);
    chTrack.style.transform = `translate3d(${-pos * 100}vw,0,0)`;
    if (!reducedMotion) chYears.forEach((y, i) => (y.style.transform = `translate3d(${(i - pos) * 8}vw,0,0)`));
    chFill.style.transform = `scaleX(${p})`;
    const cur = Math.round(pos);
    chDots.forEach((d, i) => d.classList.toggle("on", i <= cur));
    chPanels.forEach((pl, i) => pl.classList.toggle("on", Math.abs(pos - i) < 0.55));
  };
  const chSize = () => {
    chSec.style.height = chStacked() ? "" : `${chN * 100 + 20}vh`;
    if (chStacked()) { chTrack.style.transform = ""; chYears.forEach((y) => (y.style.transform = "")); chPanels.forEach((pl) => pl.classList.add("on")); }
    chUpdate();
  };
  addEventListener("scroll", () => { if (!chTicking) { chTicking = true; requestAnimationFrame(chUpdate); } }, { passive: true });
  addEventListener("resize", chSize);
  $("#ch-stops").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || chStacked()) return;
    const top = chSec.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (Number(b.dataset.i) / (chN - 1)) * (chSec.offsetHeight - innerHeight) + 2, behavior: reducedMotion ? "auto" : "smooth" });
  });
  chSize();

  /* Cards with a soft light that follows the cursor */
  if (finePointer) {
    $$(".spot").forEach((el) =>
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
        el.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
      }, { passive: true })
    );
  }

  /* ---------------- Scroll-in reveals ---------------- */
  // Section headings rise out of a mask; everything else fades up.
  const maskEls = $$(".display, .contact-title");
  maskEls.forEach((h) => { h.innerHTML = `<span class="mask"><span class="mask-in">${h.innerHTML}</span></span>`; });

  const revealEls = $$(".about-photo, .about-copy, .skills .lead, .sk-group, .sk-panel, .contact-note, .contact-mail, .contact-links, .msg");
  if (!reducedMotion && "IntersectionObserver" in window) {
    revealEls.forEach((el) => el.classList.add("in-view-target"));
    const ro = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add(en.target.matches(".display, .contact-title") ? "revealed" : "in-view");
        ro.unobserve(en.target);
      }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    [...revealEls, ...maskEls].forEach((el) => ro.observe(el));
  } else {
    maskEls.forEach((h) => h.classList.add("revealed"));
  }

  /* ---------------- Projects: 3D stage ---------------- */
  // Desktop: the section pins; scrolling brings one card to the centre at a time,
  // with its neighbours smaller at the sides. Phones / reduced motion: a swipeable row.
  const work = $("#work");
  const workBar = $("#work-bar");
  let workDrawn = false;
  const flatMQ = matchMedia("(max-width: 760px), (prefers-reduced-motion: reduce)");
  const applyFlat = () => {
    const flat = flatMQ.matches;
    work.classList.toggle("is-flat", flat);
    work.style.height = flat ? "" : `${(cards.length - 1) * 70 + 100}vh`;
    if (flat) cards.forEach((c) => c.removeAttribute("style"));
    workDrawn = false; // force a redraw when switching back to 3D
  };
  applyFlat();
  flatMQ.addEventListener ? flatMQ.addEventListener("change", applyFlat) : flatMQ.addListener(applyFlat);

  filterBox.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.getAttribute("aria-selected") === "true") return;
    const f = b.dataset.f;
    $$("button", filterBox).forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    allCards.forEach((c) => { c.hidden = f !== "All" && !c.dataset.cats.split(" ").includes(f); c.removeAttribute("style"); });
    cards = allCards.filter((c) => !c.hidden);
    const n = cards.length;
    workNote.textContent = f === "All"
      ? `${n} projects. Scroll or swipe to move through them.`
      : `${n} ${f.toLowerCase()} ${n === 1 ? "project" : "projects"}.${n > 1 ? " Scroll or swipe to move through them." : ""}`;
    workCur = 0;
    applyFlat();
    stage.scrollLeft = 0;
    workBar.style.width = "0%";
    // keep the visitor at the start of the (now shorter) Projects section
    const top = work.getBoundingClientRect().top + scrollY;
    if (scrollY > top) scrollTo({ top, behavior: "instant" });
  });
  addEventListener("resize", () => { workDrawn = false; });

  // The centre card tilts gently toward the cursor
  let tiltTX = 0, tiltTY = 0, tiltX = 0, tiltY = 0;
  if (finePointer && !reducedMotion) {
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      tiltTX = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      tiltTY = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
    }, { passive: true });
    stage.addEventListener("pointerleave", () => { tiltTX = 0; tiltTY = 0; });
  }

  stage.addEventListener("scroll", () => {
    const max = stage.scrollWidth - stage.clientWidth;
    if (max > 0) workBar.style.width = `${((stage.scrollLeft / max) * 100).toFixed(1)}%`;
  }, { passive: true });

  /* ---------------- Main loop ---------------- */
  const progress = (el) => {
    const r = el.getBoundingClientRect();
    const total = el.offsetHeight - innerHeight;
    return total > 0 ? clamp(-r.top / total, 0, 1) : 0;
  };

  let workCur = 0;
  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
  const light = $(".cursor-light");
  const atmos = $(".hero-atmos");
  let lightX = innerWidth / 2, lightY = innerHeight / 2, lx = lightX, ly = lightY;

  if (finePointer) {
    addEventListener("pointermove", (e) => {
      lightX = e.clientX;
      lightY = e.clientY;
      mouseX = (e.clientX / innerWidth) * 2 - 1;
      mouseY = (e.clientY / innerHeight) * 2 - 1;
    }, { passive: true });
  }

  function updateWork() {
    if (work.classList.contains("is-flat")) return;
    // Ease between cards so each one rests in the centre for a while
    const raw = progress(work) * (cards.length - 1);
    const base = Math.floor(raw);
    const f = clamp((raw - base - 0.3) / 0.4, 0, 1);
    const target = Math.min(base + f * f * (3 - 2 * f), cards.length - 1);
    const tiltMoving = Math.abs(tiltTX - tiltX) > 0.002 || Math.abs(tiltTY - tiltY) > 0.002;
    if (Math.abs(target - workCur) < 0.0005 && workDrawn && !tiltMoving) return;
    workDrawn = true;
    workCur = lerp(workCur, target, 0.12);
    tiltX = lerp(tiltX, tiltTX, 0.1);
    tiltY = lerp(tiltY, tiltTY, 0.1);
    const spread = cards[0].offsetWidth * 0.97; // neighbours peek in from the sides without covering the centre card
    cards.forEach((c, i) => {
      const off = i - workCur;
      const a = Math.abs(off);
      const near = clamp(1 - a * 2, 0, 1); // only the centre card tilts
      c.style.transform = `translate(-50%, -50%) translate3d(${(off * spread).toFixed(1)}px, 0, ${(-a * 380).toFixed(1)}px) rotateY(${(-off * 20 + tiltX * 6 * near).toFixed(2)}deg) rotateX(${(-tiltY * 4 * near).toFixed(2)}deg)`;
      // Cards stay opaque (so nothing shows through) and are dimmed instead
      c.style.filter = a < 0.02 ? "none" : `brightness(${(1 - Math.min(a, 1) * 0.55).toFixed(3)})`;
      c.style.opacity = clamp(2.2 - a, 0, 1).toFixed(3);
      c.style.zIndex = String(100 - Math.round(a * 10));
      c.style.pointerEvents = a < 0.5 ? "auto" : "none";
    });
    workBar.style.width = `${(progress(work) * 100).toFixed(1)}%`;
  }

  function updateCursor() {
    if (!finePointer || !document.body.classList.contains("is-settled")) return;
    lx = lerp(lx, lightX, 0.16);
    ly = lerp(ly, lightY, 0.16);
    light.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
    if (scrollY < innerHeight && !reducedMotion) {
      curX = lerp(curX, mouseX, 0.08);
      curY = lerp(curY, mouseY, 0.08);
      // `translate` (not `transform`) so it stacks with the intro animation's scale
      portrait.style.translate = `${(curX * 8).toFixed(2)}px ${(curY * 5).toFixed(2)}px`;
      atmos.style.translate = `${(curX * -14).toFixed(2)}px ${(curY * -8).toFixed(2)}px`;
    }
  }

  const pageBar = $("#scroll-progress");
  let lastPage = -1;
  function updatePageProgress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
    if (Math.abs(p - lastPage) < 0.0005) return;
    lastPage = p;
    pageBar.style.transform = `scaleX(${p.toFixed(4)})`;
  }

  function frame() {
    updateWork();
    updateCursor();
    updatePageProgress();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------------- Write to me (contact section) ---------------- */
  // No server: Send opens the visitor's own email app with everything filled in.
  (function initMessage() {
    const form = $("#msg-form");
    if (!form) return;
    const MAIL = "prasannabalaji0110@gmail.com";
    // EmailJS (dashboard.emailjs.com). The public key is meant to live in front-end code;
    // lock it to this site's domain under Account > Security. Leave it empty to use the mail-app fallback.
    const EMAILJS = { service: "service_w1esv4v", template: "template_g6sed49", publicKey: "SnSbbZLc7pO9dHHbK" };
    const direct = Boolean(EMAILJS.service && EMAILJS.template && EMAILJS.publicKey);
    const status = $("#msg-status");
    const sendBtn = $(".msg-send", form);
    const sendLabel = sendBtn.innerHTML;
    if (!direct) $(".msg-sub", form).textContent = "Opens in your email app, ready to send";
    const say = (text, ok = true) => { status.textContent = text; status.classList.toggle("bad", !ok); };
    const fields = { name: form.elements.name, email: form.elements.email, message: form.elements.message };
    const checks = {
      name: (v) => (v.trim().length >= 2 ? "" : "Please add your name."),
      email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "That email doesn't look right."),
      message: (v) => (v.trim().length >= 10 ? "" : "A few more words, please."),
    };
    const check = (key) => {
      const el = fields[key];
      const err = checks[key](el.value);
      el.closest(".msg-field").classList.toggle("invalid", !!err);
      el.setAttribute("aria-invalid", String(!!err));
      el.parentElement.querySelector(".msg-err").textContent = err;
      return !err;
    };
    Object.keys(fields).forEach((k) => {
      fields[k].addEventListener("blur", () => fields[k].value && check(k));
      fields[k].addEventListener("input", () => fields[k].closest(".msg-field").classList.contains("invalid") && check(k));
    });
    const openMailApp = (topic, name, email, message) => {
      const subject = `${topic} - from ${name}`;
      const body = `${message}\n\n${name}\n${email}`;
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };
    let lastSent = 0;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.elements.website.value) return; // hidden field only bots fill in
      const ok = Object.keys(fields).map(check).every(Boolean);
      if (!ok) { say("Fix the highlighted field and try again.", false); form.querySelector(".invalid input, .invalid textarea").focus(); return; }
      const topic = form.elements.topic.value || "Message";
      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const message = fields.message.value.trim();
      if (!direct) {
        openMailApp(topic, name, email, message);
        say(`Opening your email app... If nothing opens, write to ${MAIL}.`);
        return;
      }
      if (Date.now() - lastSent < 30000) { say("Message already sent. Give it a moment before sending another.", false); return; }
      sendBtn.disabled = true;
      sendBtn.textContent = "Sending...";
      say("");
      try {
        const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: EMAILJS.service,
            template_id: EMAILJS.template,
            user_id: EMAILJS.publicKey,
            template_params: {
              title: `${topic} - from ${name}`,
              name,
              email,
              message,
              time: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
            },
          }),
        });
        if (!res.ok) throw new Error(await res.text());
        lastSent = Date.now();
        form.reset();
        say(`Thanks, ${name}! Your message is in my inbox. I'll reply to ${email}.`);
      } catch (err) {
        say(`It didn't go through (${String(err.message || err).slice(0, 80)}). Opening your email app instead...`, false);
        openMailApp(topic, name, email, message);
      } finally {
        sendBtn.disabled = false;
        sendBtn.innerHTML = sendLabel;
      }
    });
    $("#msg-copy").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(MAIL); say("Email copied: " + MAIL); }
      catch { say("Copy didn't work here. My email is " + MAIL, false); }
    });
  })();
})();

/* ==========================================================
   Prasanna B - Portfolio script
   ========================================================== */
(() => {
  "use strict";

  /* ---------------- Content ---------------- */
  const PROJECTS = [
    {
      title: "Sonix: Voice Workflow Assistant",
      kind: "Desktop app",
      img: "assets/projects/sonix.jpg",
      alt: "Sonix Voice Assistant landing page",
      desc: "A Windows voice assistant. Say \"hey Sonix\" and it opens apps, changes settings, types text and reads the screen. It runs on the PC with no account or API key.",
      stack: "Tauri 2 · React 19 · Rust",
      link: "https://github.com/prasanna-b007/voice-workflow-assistant",
    },
    {
      title: "Placify AI",
      kind: "Team project · IJSREM paper, Oct 2026",
      img: "assets/projects/placify.jpg",
      alt: "Placify sign-in page: a steady place to prepare for your first software job",
      desc: "Placement-prep platform: a coding arena with a real code runner, mock interviews, resume analysis and an ML service that estimates placement readiness.",
      stack: "React · Express · Prisma · FastAPI · RAG",
      link: "https://github.com/MONISH581/Placify-AI",
    },
    {
      title: "AREE",
      kind: "Team project · Smart India Hackathon",
      img: "assets/projects/aree.jpg",
      alt: "AREE environmental command centre dashboard",
      desc: "Autonomous Regulatory Escalation Engine. Couples air-pollution and weather data for Delhi NCR to forecast when pollution will linger, so authorities can act early.",
      stack: "Python · FastAPI · Next.js · Open-Meteo",
      link: "https://github.com/jeyamoorthi/AREE",
    },
    {
      title: "SAI Sports Talent Assessment",
      kind: "Team project · Android",
      img: "assets/projects/sports.jpg",
      alt: "Officials' sign-in screen of the SAI talent assessment dashboard",
      desc: "Athletes record fitness tests on a phone. Pose detection on the device counts reps and measures jumps, then the server re-checks every result.",
      stack: "Kotlin · Jetpack Compose · MediaPipe · FastAPI",
      link: "https://github.com/prasanna-b007/Fit4All",
    },
    {
      title: "SEO Audit",
      kind: "Web app",
      img: "assets/projects/seo.jpg",
      alt: "SEO Audit home page: see what a search engine sees on your page",
      desc: "Enter a web address and get a scored breakdown of its on-page SEO, with every issue paired to its fix and ordered by what costs you the most.",
      stack: "React · Node.js · Express · MongoDB",
      link: "https://github.com/prasanna-b007/SEO",
    },
    {
      title: "Health-Bot",
      kind: "Mobile app",
      steps: ["Describe your symptoms", "Get a risk level", "Find a nearby hospital"],
      desc: "Healthcare triage app. You describe your symptoms in a chat and it rates the risk as low, moderate or high, flags emergencies and suggests nearby hospitals.",
      stack: "Flutter · Rasa · Python",
      link: "https://github.com/prasanna-b007/Health-Bot",
    },
    {
      title: "Lifora",
      kind: "Mobile app · Wearable",
      steps: ["Wearable sends an alert", "Contacts are notified", "GPS location is shared"],
      desc: "Emergency alert app for a smart wearable. It connects over Bluetooth, notifies emergency contacts in escalating layers and shares the GPS location.",
      stack: "Flutter · Node.js · Express · BLE",
      link: "https://github.com/prasanna-b007/Lifora",
    },
    {
      title: "Prompt Craft AI",
      kind: "Web app · IJRPR paper, Apr 2026",
      steps: ["Describe your app idea", "AI writes the code", "Preview and export"],
      desc: "Turns a plain-language app idea into React, Express and MongoDB code, with a working preview and a one-click zip export.",
      stack: "React · TypeScript · Gemini · Puter.js",
      link: "https://github.com/MONISH581/PromptCraft-Vibe-Coder-",
    },
    {
      title: "Internal Mark Entry System",
      kind: "Web app · IJRPR paper, Nov 2025",
      steps: ["Faculty enter marks", "Totals are calculated", "Reports are generated"],
      desc: "Replaces Excel-based internal mark tracking with one platform for faculty, HODs, advisors and students, with role-based access and reports.",
      stack: "React · Node.js · Express · PostgreSQL",
    },
    {
      title: "Peer Code Review Portal",
      kind: "Web app",
      steps: ["Submit your code", "Peers review it", "AI suggests fixes"],
      desc: "Developers submit code, review each other's work and get AI suggestions. Includes challenges, a reviewer leaderboard and an admin console.",
      stack: "Node.js · Express · MongoDB · Groq",
    },
  ];

  // Skills, and the projects each one was used in (drives the Skills section)
  const SKILL_GROUPS = [
    ["Languages", ["Python", "JavaScript", "TypeScript", "Kotlin", "Dart", "Rust", "SQL"]],
    ["Web", ["React", "Next.js", "Node.js", "Express", "FastAPI", "Tailwind CSS"]],
    ["AI", ["LLM apps", "RAG", "Gemini API", "MediaPipe", "Rasa"]],
    ["Mobile and desktop", ["Flutter", "Jetpack Compose", "Tauri"]],
    ["Data", ["PostgreSQL", "MongoDB", "Prisma", "Firebase"]],
  ];
  const USED_IN = [
    ["Sonix", ["Rust", "React", "Tauri"]],
    ["Placify AI", ["Python", "TypeScript", "SQL", "React", "Node.js", "Express", "FastAPI", "LLM apps", "RAG", "Gemini API", "Prisma"]],
    ["AREE", ["Python", "React", "Next.js", "FastAPI"]],
    ["SAI Sports Talent Assessment", ["Python", "Kotlin", "SQL", "FastAPI", "MediaPipe", "Jetpack Compose", "PostgreSQL", "Firebase"]],
    ["SEO Audit", ["JavaScript", "React", "Node.js", "Express", "MongoDB"]],
    ["Health-Bot", ["Python", "Dart", "Rasa", "Flutter"]],
    ["Lifora", ["JavaScript", "Dart", "Node.js", "Express", "Flutter"]],
    ["Prompt Craft AI", ["TypeScript", "React", "LLM apps", "Gemini API"]],
    ["Internal Mark Entry System", ["JavaScript", "SQL", "React", "Node.js", "Express", "PostgreSQL"]],
    ["Peer Code Review Portal", ["JavaScript", "Node.js", "Express", "LLM apps", "MongoDB"]],
    ["AZUO website (freelance)", ["TypeScript", "React", "Next.js", "Tailwind CSS"]],
    ["Ardotec website (freelance)", ["JavaScript", "React", "Tailwind CSS", "Firebase"]],
  ];

  const TIMELINE = [
    { date: "Aug 2026 - now", title: "Software Development Engineer Intern", sub: "Sustain World Pvt. Ltd. · frontend and backend work on a sustainability platform", type: "Work" },
    { date: "Oct 2026", title: "Placify AI published", sub: "IJSREM, Vol. 10, Issue 10 · DOI 10.55041/IJSREM67998", type: "Paper" },
    { date: "Aug 2026", title: "Top Performer, SIH Internal Hackathon", sub: "Sri Shakthi Institute of Engineering and Technology", type: "Award" },
    { date: "Apr 2026", title: "Prompt Craft AI published", sub: "International Journal of Research Publication and Reviews, Vol. 7, Issue 4", type: "Paper" },
    { date: "2026", title: "Freelance websites for AZUO and Ardotec", sub: "Next.js, React, TypeScript, Tailwind CSS, EmailJS, Firebase", type: "Freelance" },
    { date: "Nov 2025", title: "Internal Mark Entry System published", sub: "International Journal of Research Publication and Reviews, Vol. 6, Issue 11", type: "Paper" },
    { date: "2024 - 2028", title: "B.E. Computer Science and Engineering", sub: "Sri Shakthi Institute of Engineering and Technology · CGPA 8.39 / 10", type: "Education" },
  ];

  // Hackathons, contests, workshops, certifications: [name, where / when]
  const EXTRAS = [
    {
      title: "Hackathons",
      wide: true,
      items: [
        ["Vivekananda Innovation Hackathon 2026", "DTU, New Delhi"],
        ["Avartan Sustainability Ideathon", "IIT Gandhinagar"],
        ["Ti-Forge 24-hr Hackathon", "REC, Chennai"],
        ["TechSprint", "Cummins College, Pune"],
        ["Hackday 1.0", "Decodep"],
        ["Compass Crew AI Innovation Challenge", "2026"],
        ["IdeaForge, Buildathon", "2026"],
      ],
    },
    {
      title: "Coding contests",
      items: [
        ["Py-Quest", "RankUp"],
        ["Loop Legends", "Rotaract District 3206"],
        ["Dual Debug", "KALAM 2025"],
      ],
    },
    {
      title: "Workshops and events",
      items: [
        ["NVIDIA RTX AI PC Day", "Coimbatore, Jan 2026"],
        ["Tamil Nadu Global Startup Summit", "Oct 2025"],
        ["Python Programming Workshop", "NIT Trichy, Feb 2025"],
      ],
    },
    {
      title: "Certifications",
      items: [
        ["Prompt Engineering", "IBM, 2026"],
        ["Python Masterclass", "Udemy, 2025"],
        ["Python Engineer", "Mimo, 2024"],
      ],
    },
  ];

  // Words in the statement that get the ember colour
  const HIGHLIGHT = ["voice", "assistant", "ai", "sports", "talent", "assessment", "platform,", "air-pollution", "forecasting", "engine.", "published", "papers."];

  /* ---------------- Helpers ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  /* ---------------- Intro ---------------- */
  const start = () => {
    document.body.classList.add("is-ready");
    setTimeout(() => document.body.classList.add("is-settled"), reducedMotion ? 0 : 2800);
  };
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1500))]).then(start);

  /* Portrait fallback when assets/portrait.jpg is missing */
  const portrait = $("#portrait");
  const pImg = $("img", portrait);
  const noPhoto = () => portrait.classList.add("no-photo");
  if (pImg.complete && pImg.naturalWidth === 0) noPhoto();
  pImg.addEventListener("error", noPhoto);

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
    <article class="card spot">
      ${p.img
        ? `<figure class="card-shot"><img src="${p.img}" alt="${esc(p.alt)}" loading="lazy" /></figure>`
        : `<ol class="card-shot card-steps">${p.steps.map((st) => `<li>${esc(st)}</li>`).join("")}</ol>`}
      <div class="card-body">
        <p class="card-meta">${esc(p.kind)}</p>
        <h3>${esc(p.title)}</h3>
        <p class="card-desc">${esc(p.desc)}</p>
        <p class="card-stack">${esc(p.stack)}</p>
        ${p.link ? `<a class="card-link" href="${p.link}" target="_blank" rel="noopener">Code on GitHub &nearr;</a>` : ""}
      </div>
    </article>`
  ).join("");
  const cards = $$(".card", stage);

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

  $("#timeline").innerHTML = TIMELINE.map(
    (t) => `<li class="tl-item">
      <span class="tl-date">${esc(t.date)}</span>
      <div><h3 class="tl-title">${esc(t.title)}</h3><p class="tl-sub">${esc(t.sub)}</p></div>
      <span class="tl-type">${esc(t.type)}</span>
    </li>`
  ).join("");

  $("#extras").innerHTML = EXTRAS.map(
    (x, i) => `<article class="xcard spot${x.wide ? " wide" : ""}" style="--i:${i}">
      <header class="xcard-head"><h3>${esc(x.title)}</h3><span class="xcard-count" aria-label="${x.items.length} in total">${x.items.length}</span></header>
      <ul class="xlist">${x.items.map(([name, where]) => `<li><span>${esc(name)}</span><span>${esc(where)}</span></li>`).join("")}</ul>
    </article>`
  ).join("");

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
  const revealEls = $$(".about-photo, .about-copy, .skills .display, .skills .lead, .sk-group, .sk-panel, .journey .display, .tl-item, .xcard, .contact-title, .contact-note, .contact-mail, .contact-links");
  if (!reducedMotion && "IntersectionObserver" in window) {
    revealEls.forEach((el) => el.classList.add("in-view-target"));
    const ro = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in-view"); ro.unobserve(en.target); }
      }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => ro.observe(el));
  }

  /* ---------------- Statement: split words ---------------- */
  const stText = $("#statement-text");
  stText.setAttribute("aria-label", stText.textContent);
  stText.innerHTML = stText.textContent
    .split(" ")
    .map((w) => `<span class="w${HIGHLIGHT.includes(w.toLowerCase()) ? " hl" : ""}" aria-hidden="true">${esc(w)}</span>`)
    .join(" ");
  const words = $$(".w", stText);
  // Each screenshot appears once the last word of its phrase is lit
  const shots = $$(".st-shot").map((el) => ({
    el,
    at: words.findIndex((w) => w.textContent.toLowerCase() === el.dataset.after) + 1,
  }));
  const wipe = $(".statement-wipe");
  const statement = $("#statement");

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
  addEventListener("resize", () => { workDrawn = false; });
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
  let lastStatement = -1;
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

  function updateStatement() {
    const p = progress(statement);
    if (Math.abs(p - lastStatement) >= 0.001) {
      lastStatement = p;
      const lit = Math.floor(clamp(p / 0.66, 0, 1) * words.length + 0.0001);
      words.forEach((w, i) => w.classList.toggle("on", i < lit));
      shots.forEach((s) => s.el.classList.toggle("on", s.at > 0 && lit >= s.at));
      const wp = clamp((p - 0.78) / 0.2, 0, 1);
      wipe.style.clipPath = `circle(${(wp * 160).toFixed(2)}% at 50% 110%)`;
      wipe.dataset.p = wp.toFixed(2);
    }
    // Light glass nav while the paper section sits under it
    const r = statement.getBoundingClientRect();
    nav.classList.toggle("on-light", r.top < 70 && r.bottom > 70 && Number(wipe.dataset.p || 0) < 0.6);
  }

  function updateWork() {
    if (work.classList.contains("is-flat")) return;
    // Ease between cards so each one rests in the centre for a while
    const raw = progress(work) * (cards.length - 1);
    const base = Math.floor(raw);
    const f = clamp((raw - base - 0.3) / 0.4, 0, 1);
    const target = Math.min(base + f * f * (3 - 2 * f), cards.length - 1);
    if (Math.abs(target - workCur) < 0.0005 && workDrawn) return;
    workDrawn = true;
    workCur = lerp(workCur, target, 0.12);
    const spread = cards[0].offsetWidth * 0.97; // neighbours peek in from the sides without covering the centre card
    cards.forEach((c, i) => {
      const off = i - workCur;
      const a = Math.abs(off);
      c.style.transform = `translate(-50%, -50%) translate3d(${(off * spread).toFixed(1)}px, 0, ${(-a * 380).toFixed(1)}px) rotateY(${(-off * 20).toFixed(2)}deg)`;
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

  function frame() {
    updateStatement();
    updateWork();
    updateCursor();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ==========================================================
   Prasanna B - Portfolio script
   ========================================================== */
(() => {
  "use strict";

  /* ---------------- Content ---------------- */
  const GITHUB = "https://github.com/prasanna-b007";

  const PROJECTS = [
    {
      title: "Sonix: Voice Workflow Assistant",
      meta: "Desktop · AI",
      desc: "Voice-controlled desktop assistant that understands natural-language commands, runs multi-step workflows and automates OS-level tasks.",
      tags: ["Tauri", "React", "Rust", "Google Gemini"],
      link: "https://github.com/prasanna-b007/voice-workflow-assistant",
    },
    {
      title: "Placify AI",
      meta: "Web · AI",
      badge: "Published · IJSREM 2026",
      desc: "AI-powered placement preparation platform with sandboxed code execution, retrieval-augmented mentoring and placement-readiness prediction.",
      tags: ["LLMs", "RAG", "Code Sandbox", "ML"],
      link: GITHUB,
    },
    {
      title: "AI Sports Talent Assessment",
      meta: "Mobile · Computer Vision",
      desc: "Pose-based exercise analysis and athlete evaluation, scoring movements in real time from the phone camera.",
      tags: ["Kotlin", "Jetpack Compose", "FastAPI", "MediaPipe", "OpenCV", "TF Lite"],
      link: GITHUB,
    },
    {
      title: "AREE: Autonomous Regulatory Escalation Engine",
      meta: "Data · Environment",
      desc: "Environmental intelligence system combining air-pollution and weather data for risk forecasting, regulatory decision support and public alerts.",
      tags: ["Forecasting", "Air Quality", "Weather Data", "Alerts"],
      link: GITHUB,
    },
    {
      title: "Prompt Craft AI: Elite Full Stack Generator",
      meta: "Web · Generative AI",
      badge: "Published · IJRPR 2026",
      desc: "Turns a high-level prompt into a full-stack application architecture, generating UI components, backend logic and deployment-ready scaffolding.",
      tags: ["React", "Node.js", "Gemini AI", "PostgreSQL"],
      link: GITHUB,
    },
    {
      title: "Internal Mark Entry System",
      meta: "Web · Education",
      badge: "Published · IJRPR 2025",
      desc: "Centralised academic platform replacing Excel-based internal mark tracking for faculty, HODs, advisors and students, with role-based access and reports.",
      tags: ["React", "Node.js", "Express", "PostgreSQL"],
      link: GITHUB,
    },
  ];

  const SKILLS = [
    { group: "Languages", items: ["Python", "Java", "C", "JavaScript", "TypeScript", "Kotlin", "Dart", "SQL"] },
    { group: "Frameworks & Tools", items: ["React.js", "Next.js", "Node.js", "Express.js", "FastAPI", "Flutter", "Tailwind CSS", "REST APIs", "Git", "Docker", "Postman"] },
    { group: "AI / ML", items: ["Machine Learning", "NLP", "LLMs", "RAG", "AI Agents", "Prompt Engineering", "Gemini API", "OpenAI API", "Rasa", "MediaPipe", "OpenCV"] },
    { group: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Firebase"] },
  ];

  const MARQUEE = ["Full Stack", "Applied AI", "React", "FastAPI", "LLMs & RAG", "Flutter", "PostgreSQL", "AI Agents", "Rust", "Next.js"];

  const TIMELINE = [
    { date: "Aug 2026 - Now", title: "Software Development Engineer Intern", sub: "Sustain World Pvt. Ltd. · frontend and backend work on a sustainability platform", type: "Work" },
    { date: "Oct 2026", title: "Placify AI published", sub: "IJSREM, Vol. 10, Issue 10 · DOI 10.55041/IJSREM67998", type: "Paper" },
    { date: "Aug 2026", title: "Top Performer, SIH Internal Hackathon", sub: "Sri Shakthi Institute of Engineering and Technology", type: "Award" },
    { date: "Apr 2026", title: "Prompt Craft AI published", sub: "International Journal of Research Publication and Reviews, Vol. 7, Issue 4", type: "Paper" },
    { date: "2026", title: "Freelance websites for AZUO & Ardotec", sub: "Next.js, React, TypeScript, Tailwind CSS, EmailJS, Firebase", type: "Freelance" },
    { date: "Nov 2025", title: "Internal Mark Entry System published", sub: "International Journal of Research Publication and Reviews, Vol. 6, Issue 11", type: "Paper" },
    { date: "2024 - 2028", title: "B.E. Computer Science and Engineering", sub: "Sri Shakthi Institute of Engineering and Technology · CGPA 8.39 / 10", type: "Education" },
  ];

  const DOORS = {
    who: {
      num: "01 — Who I Am",
      title: "Who I Am",
      body: `<p>I'm <strong>Prasanna</strong>, a B.E. Computer Science and Engineering student (2024 - 2028) at Sri Shakthi Institute of Engineering and Technology, Coimbatore, with a <strong>CGPA of 8.39 / 10</strong>.</p>
        <ul>
          <li><strong>3 research papers</strong> published in IJRPR and IJSREM.</li>
          <li><strong>Top Performer</strong> at the SIH Internal Hackathon, plus 7 national hackathons.</li>
          <li>Currently a <strong>Software Development Engineer Intern</strong> at Sustain World Pvt. Ltd.</li>
        </ul>`,
    },
    what: {
      num: "02 — What I Do",
      title: "What I Do",
      body: `<ul>
          <li><strong>Full-stack web:</strong> React, Next.js, Node.js and FastAPI with PostgreSQL or MongoDB.</li>
          <li><strong>Applied AI:</strong> LLM apps, RAG, AI agents and prompt engineering with Gemini and OpenAI.</li>
          <li><strong>Mobile &amp; desktop:</strong> Flutter, Kotlin with Jetpack Compose, and Tauri with Rust.</li>
          <li><strong>Freelance:</strong> responsive company websites for clients like AZUO and Ardotec.</li>
        </ul>
        <p><a href="#work" class="card-link" data-close>See my work &rarr;</a></p>`,
    },
    how: {
      num: "03 — How I Think",
      title: "How I Think",
      body: `<ul>
          <li><strong>Learn by building.</strong> Every new tool I know came from a real project.</li>
          <li><strong>Ship small, then improve.</strong> Get a working version out, test it, iterate.</li>
          <li><strong>Review everything.</strong> Tests and code reviews catch what I miss.</li>
          <li><strong>People first.</strong> Fast, clear and accessible beats clever.</li>
        </ul>`,
    },
  };

  /* ---------------- Helpers ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  /* ---------------- Intro choreography ---------------- */
  const start = () => {
    document.body.classList.add("is-ready");
    setTimeout(() => document.body.classList.add("is-settled"), reducedMotion ? 0 : 3200);
  };
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1500))]).then(start);

  /* Portrait fallback when assets/portrait.jpg is missing */
  const portrait = $("#portrait");
  const pImg = $("img", portrait);
  const noPhoto = () => portrait.classList.add("no-photo");
  if (pImg.complete && pImg.naturalWidth === 0) noPhoto();
  pImg.addEventListener("error", noPhoto);

  /* Notification */
  $(".notif-close").addEventListener("click", () => $("#notif").classList.add("is-gone"));

  /* ---------------- Nav ---------------- */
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
    (p, i) => `
    <article class="card">
      <div class="card-top">
        <span class="card-index">${String(i + 1).padStart(2, "0")}</span>
        <span class="card-year">${esc(p.meta)}</span>
      </div>
      ${p.badge ? `<span class="card-badge">${esc(p.badge)}</span>` : ""}
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <div class="card-tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      <a class="card-link" href="${p.link}" target="_blank" rel="noopener">${p.link === GITHUB ? "View on GitHub" : "View source"} &nearr;</a>
    </article>`
  ).join("");
  const cards = $$(".card", stage);

  $("#skill-groups").innerHTML = SKILLS.map(
    (g) => `<div class="skill-group"><h3>${esc(g.group)}</h3><div class="chips">${g.items.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>`
  ).join("");

  const mq = MARQUEE.map((m) => `<span>${esc(m)}</span>`).join("");
  $("#marquee-track").innerHTML = mq + mq; // doubled for a seamless loop

  $("#timeline").innerHTML = TIMELINE.map(
    (t) => `<li class="tl-item">
      <span class="tl-date">${esc(t.date)}</span>
      <div><h3 class="tl-title">${esc(t.title)}</h3><p class="tl-sub">${esc(t.sub)}</p></div>
      <span class="tl-type">${esc(t.type)}</span>
    </li>`
  ).join("");

  /* ---------------- Doors dialog ---------------- */
  const dlg = $("#door-dialog");
  $$(".door").forEach((d) =>
    d.addEventListener("click", () => {
      const c = DOORS[d.dataset.door];
      $("#door-dialog-num").textContent = c.num;
      $("#door-dialog-title").textContent = c.title;
      $("#door-dialog-body").innerHTML = c.body;
      dlg.showModal();
    })
  );
  $(".dialog-close", dlg).addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
  });

  /* ---------------- Scroll-in reveals ---------------- */
  const revealEls = $$(".section-head, .doors, .skill-groups, .exploring, .tl-item, .extra, .contact-title, .contact-mail, .contact-links");
  if (!reducedMotion && "IntersectionObserver" in window) {
    revealEls.forEach((el) => el.classList.add("in-view-target"));
    const ro = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in-view"); ro.unobserve(en.target); }
      }),
      { rootMargin: "0px 0px -10% 0px" }
    );
    revealEls.forEach((el) => ro.observe(el));
  }

  /* ---------------- Statement: split words ---------------- */
  const stText = $("#statement-text");
  const HL = new Set(["rough", "ideas", "people", "deploy."]);
  stText.setAttribute("aria-label", stText.textContent);
  stText.innerHTML = stText.textContent
    .split(" ")
    .map((w) => `<span class="w${HL.has(w.toLowerCase()) ? " hl" : ""}" aria-hidden="true">${esc(w)}</span>`)
    .join(" ");
  const words = $$(".w", stText);
  const tags = $$(".tag");
  const wipe = $(".statement-wipe");
  const statement = $("#statement");
  const nav = $("#nav");

  /* ---------------- Work: flat vs 3D ---------------- */
  const work = $("#work");
  const workBar = $("#work-bar");
  let workDrawn = false;
  const flatMQ = matchMedia("(max-width: 760px), (prefers-reduced-motion: reduce)");
  const applyFlat = () => {
    work.classList.toggle("is-flat", flatMQ.matches);
    workDrawn = false; // force a redraw when switching back to 3D
  };
  applyFlat();
  flatMQ.addEventListener ? flatMQ.addEventListener("change", applyFlat) : flatMQ.addListener(applyFlat);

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
    if (Math.abs(p - lastStatement) < 0.001) return;
    lastStatement = p;
    const textP = clamp(p / 0.62, 0, 1);
    const lit = Math.floor(textP * words.length + 0.0001);
    words.forEach((w, i) => w.classList.toggle("on", i < lit));
    tags.forEach((t, i) => t.classList.toggle("on", p > 0.12 + i * 0.1));
    const wp = clamp((p - 0.74) / 0.18, 0, 1);
    wipe.style.clipPath = `circle(${(wp * 160).toFixed(2)}% at 50% 110%)`;
    wipe.classList.toggle("done", wp > 0.85);

    // Light glass nav while the paper section sits under it
    const r = statement.getBoundingClientRect();
    nav.classList.toggle("on-light", r.top < 70 && r.bottom > 70 && wp < 0.6);
  }

  function updateWork() {
    if (work.classList.contains("is-flat")) return;
    // Ease between cards so each one "dwells" in the centre for a while
    const raw = progress(work) * (cards.length - 1);
    const base = Math.floor(raw);
    const f = clamp((raw - base - 0.3) / 0.4, 0, 1);
    const target = Math.min(base + f * f * (3 - 2 * f), cards.length - 1);
    if (Math.abs(target - workCur) < 0.0005 && workDrawn) return;
    workDrawn = true;
    workCur = lerp(workCur, target, reducedMotion ? 1 : 0.12);
    const spread = Math.min(stage.clientWidth * 0.42, 520);
    cards.forEach((c, i) => {
      const off = i - workCur;
      const a = Math.abs(off);
      c.style.transform = `translate(-50%, -50%) translate3d(${(off * spread).toFixed(1)}px, 0, ${(-a * 420).toFixed(1)}px) rotateY(${(-off * 24).toFixed(2)}deg)`;
      c.style.opacity = clamp(1 - a * 0.42, 0, 1).toFixed(3);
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
    if (scrollY < innerHeight) {
      curX = lerp(curX, mouseX, 0.08);
      curY = lerp(curY, mouseY, 0.08);
      // `translate` (not `transform`) so it stacks with the intro animation's scale
      portrait.style.translate = `${(curX * 10).toFixed(2)}px ${(curY * 6).toFixed(2)}px`;
      atmos.style.translate = `${(curX * -16).toFixed(2)}px ${(curY * -10).toFixed(2)}px`;
    }
  }

  function frame() {
    updateStatement();
    updateWork();
    updateCursor();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------------- 3D Robot (three.js) ---------------- */
  function initRobot() {
    const canvas = $("#robot");
    const wrap = canvas.parentElement;
    const THREE = window.THREE;
    if (!THREE) { wrap.classList.add("no-webgl"); return; }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch (err) {
      wrap.classList.add("no-webgl");
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.7, 10);
    camera.lookAt(0, 0.25, 0);

    scene.add(new THREE.HemisphereLight(0xffe2d0, 0x1a0603, 0.6));
    const key = new THREE.DirectionalLight(0xffffff, 0.85);
    key.position.set(3, 5, 6);
    scene.add(key);
    const ember = new THREE.PointLight(0xff6b2c, 2.4, 22);
    ember.position.set(-3.5, 1, 3);
    scene.add(ember);
    const rim = new THREE.PointLight(0xffa064, 1.6, 22);
    rim.position.set(3.5, -1, -3);
    scene.add(rim);

    const shell = new THREE.MeshStandardMaterial({ color: 0xefe6de, metalness: 0.2, roughness: 0.32 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x150f0d, metalness: 0.65, roughness: 0.22 });
    const glow = new THREE.MeshBasicMaterial({ color: 0xff8a45 });

    const robot = new THREE.Group();
    scene.add(robot);

    // Head
    const head = new THREE.Group();
    head.position.y = 1.35;
    robot.add(head);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), shell);
    skull.scale.set(1.18, 0.95, 1);
    head.add(skull);
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.82, 48, 32), dark);
    visor.scale.set(1.08, 0.62, 0.52);
    visor.position.set(0, -0.02, 0.6);
    head.add(visor);
    const eyes = [];
    [-0.33, 0.33].forEach((x) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 16), glow);
      eye.scale.set(1, 1.25, 0.5);
      eye.position.set(x, 0.02, 1.0);
      head.add(eye);
      eyes.push(eye);
    });
    [-1, 1].forEach((s) => {
      const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.22, 32), dark);
      ear.rotation.z = Math.PI / 2;
      ear.position.set(s * 1.15, 0, 0);
      head.add(ear);
      const earRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 12, 32), glow);
      earRing.rotation.y = Math.PI / 2;
      earRing.position.set(s * 1.27, 0, 0);
      head.add(earRing);
    });
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.45, 12), dark);
    stalk.position.y = 1.12;
    head.add(stalk);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 16), glow);
    bulb.position.y = 1.38;
    head.add(bulb);

    // Neck + body
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.38, 24), dark);
    neck.position.y = 0.3;
    robot.add(neck);
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), shell);
    body.scale.set(0.95, 1.05, 0.8);
    body.position.y = -0.85;
    robot.add(body);
    const core = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 16, 40), glow);
    core.position.set(0, -0.65, 0.8);
    robot.add(core);

    // Arms
    const arms = [];
    [-1, 1].forEach((s) => {
      const arm = new THREE.Group();
      arm.position.set(s * 1.0, -0.35, 0);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 1.0, 20), shell);
      upper.position.y = -0.5;
      arm.add(upper);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), dark);
      hand.position.y = -1.08;
      arm.add(hand);
      arm.rotation.z = s * 0.28;
      robot.add(arm);
      arms.push(arm);
    });

    // Floating ring
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.035, 12, 80), glow);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -2.25;
    scene.add(ring);

    // Resize
    const resize = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(wrap);
    else addEventListener("resize", resize);
    resize();

    // Pointer (anywhere on page)
    let tx = 0, ty = 0;
    addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      tx = clamp((e.clientX - (r.left + r.width / 2)) / (innerWidth / 2), -1, 1);
      ty = clamp((e.clientY - (r.top + r.height * 0.35)) / (innerHeight / 2), -1, 1);
    }, { passive: true });

    // Visibility
    let visible = false;
    let running = false;
    new IntersectionObserver((en) => {
      visible = en[0].isIntersecting;
      if (visible && !running) { running = true; requestAnimationFrame(tick); }
    }).observe(wrap);

    const clock = new THREE.Clock();
    let nextBlink = 2.5;
    function tick() {
      if (!visible) { running = false; return; }
      const t = clock.getElapsedTime();

      // Idle look-around on touch devices
      const lx = finePointer ? tx : Math.sin(t * 0.6) * 0.6;
      const ly = finePointer ? ty : Math.sin(t * 0.9) * 0.2;

      head.rotation.y = lerp(head.rotation.y, lx * 0.65, 0.08);
      head.rotation.x = lerp(head.rotation.x, ly * 0.35, 0.08);
      robot.rotation.y = lerp(robot.rotation.y, lx * 0.18, 0.05);

      if (!reducedMotion) {
        robot.position.y = Math.sin(t * 1.3) * 0.08;
        arms[0].rotation.x = Math.sin(t * 1.3) * 0.12;
        arms[1].rotation.x = -Math.sin(t * 1.3) * 0.12;
        ring.scale.setScalar(1 + Math.sin(t * 2) * 0.04);
        ring.rotation.z = t * 0.4;
        bulb.scale.setScalar(1 + Math.sin(t * 4) * 0.15);
      }

      // Blink
      if (t > nextBlink) {
        const k = (t - nextBlink) / 0.14;
        const s = k < 1 ? Math.abs(1 - 2 * k) : 1;
        eyes.forEach((e) => (e.scale.y = 1.25 * Math.max(s, 0.08)));
        if (k >= 1) nextBlink = t + 2.5 + Math.random() * 3;
      }

      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    }
  }

  if (document.readyState === "complete") initRobot();
  else addEventListener("load", initRobot);
})();

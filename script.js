const PROJECTS = [
  {
    title: "Project 1",
    tech: "HTML & CSS",
    desc: "Isulat dito ang description ng Project 1: ano ang ginawa mo at ano ang natutunan mo.",
    link: "https://github.com/Miggie-30",
  },
  {
    title: "Project 2",
    tech: "HTML & CSS",
    desc: "Isulat dito ang description ng Project 2.",
    link: "https://github.com/Miggie-30",
  },
  {
    title: "Project 3",
    tech: "HTML & CSS",
    desc: "Isulat dito ang description ng Project 3.",
    link: "https://github.com/Miggie-30",
  },
];

const CONTACT = {
  email: "jsusana497@gmail.com",
  github: "https://github.com/Miggie-30",
  linkedin: "https://linkedin.com/in/Juan Miguel D. Susana",
};

(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- 1. Ayusin ang nav kung hindi ito nakasara sa HTML ---------- */
  const nav = $(".topbar");
  if (nav) {
    const stray = Array.from(nav.children).filter((el) => el.tagName !== "A");
    let anchor = nav;
    stray.forEach((el) => {
      anchor.after(el);
      anchor = el;
    });
  }

  const footer = $(".contact");
  const cards = $$(".card");
  const page = location.pathname.split("/").pop() || "index.html";
  const isHome = Boolean($(".hero--center") && $(".projects"));
  if (isHome) document.body.classList.add("layout-home");

  const style = document.createElement("style");
  style.textContent = `
    /* nav buttons (lahat ng page) */
    body .topbar a {
      padding: .45rem 1rem;
      border-radius: 999px;
      border-color: transparent;
      transition: background .2s, color .2s;
    }
    body .topbar a:hover { background: rgba(0,0,0,.09); border-color: transparent; }
    body .topbar a[aria-current="page"] { background: #000; color: #fff; border-color: transparent; }

    /* layout ng home page: menu sa kaliwa, hero sa gitna, projects sa kanan */
    body.layout-home {
      display: grid;
      grid-template-columns: 170px minmax(280px, 26vw) minmax(0, 1fr);
      gap: 2rem;
      align-items: start;
      min-height: 100vh;
      padding: 1.5rem 2rem 2rem;
      background: var(--bar-bg, #e0e0e0);
    }
    body.layout-home .topbar {
      position: sticky;
      top: 1.5rem;
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;
      gap: .35rem;
      padding: 0;
      background: transparent;
    }
    body.layout-home .hero {
      margin: 0;
      padding: 2.5rem 1.5rem;
      border-radius: 28px;
      box-shadow: 8px 10px 22px rgba(0,0,0,.18);
    }
    body.layout-home .name { font-size: clamp(2.8rem, 4.6vw, 5.2rem); }
    body.layout-home .role { font-size: clamp(1.2rem, 2vw, 2rem); letter-spacing: .04em; }
    body.layout-home .more {
      margin-top: 1.75rem;
      padding: .7rem 1.4rem;
      border-radius: 999px;
      background: #000;
      color: #fff;
      font-size: 1rem;
      letter-spacing: .04em;
      text-decoration: none;
      text-transform: uppercase;
    }
    body.layout-home .more:hover { background: var(--slate, #4a6580); letter-spacing: .08em; }
    body.layout-home .projects { margin: 0; padding: 0; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
    body.layout-home .tagline { max-width: 640px; margin: 2rem auto 0; font-size: 1rem; color: #333; }

    @media (max-width: 900px) {
      body.layout-home { display: block; padding: 0; }
      body.layout-home .topbar {
        top: 0;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        padding: .75rem;
        background: var(--bar-bg, #e0e0e0);
      }
      body.layout-home .hero { margin: 1.25rem; }
      body.layout-home .projects { padding: 0 1.25rem; }
    }

    /* animation (kung hindi naka-reduce motion) */
    @keyframes js-rise { from { opacity: 0; transform: translateY(18px); } }
    @keyframes js-pulse { 50% { transform: translateY(-10px); } }
    @media (prefers-reduced-motion: no-preference) {
      body.layout-home .hero,
      body.layout-home .card { animation: js-rise .6s ease backwards; }
      body.layout-home .card:nth-child(2) { animation-delay: .1s; }
      body.layout-home .card:nth-child(3) { animation-delay: .2s; }
      body.layout-home .card.js-pulse { animation: js-pulse .6s ease; }
    }

    /* buttons */
    .js-clickable { cursor: pointer; }
    .js-btn {
      margin-top: .9rem;
      font-family: var(--alt, sans-serif);
      font-size: 1rem;
      padding: .55rem 1.1rem;
      border: 2px solid var(--ink, #000);
      border-radius: 999px;
      background: transparent;
      color: var(--ink, #000);
      cursor: pointer;
      transition: background .2s, color .2s;
    }
    .js-btn:hover, .js-btn:focus-visible { background: var(--ink, #000); color: #fff; }
    .contact .js-btn { margin-top: 1.25rem; }

    /* popup */
    .js-modal {
      border: none;
      border-radius: 28px;
      padding: 2rem;
      width: min(92vw, 520px);
      margin: auto;
      color: var(--ink, #000);
      background: var(--hero-bg, #f0f0f0);
      box-shadow: 10px 14px 30px rgba(0,0,0,.35);
    }
    .js-modal::backdrop { background: rgba(0,0,0,.55); }
    .js-modal h3 { font-family: var(--display, Impact, sans-serif); font-weight: 400; font-size: 2.2rem; text-transform: uppercase; color: var(--name, #3b3b3b); }
    .js-tech { font-family: var(--alt, sans-serif); font-weight: 700; margin: .25rem 0 1rem; }
    .js-desc { margin-bottom: 1.5rem; }
    .js-actions { display: flex; flex-wrap: wrap; gap: .6rem; }
    .js-actions .js-btn { margin-top: 0; text-decoration: none; display: inline-block; }
    .js-actions .js-primary { background: var(--ink, #000); color: #fff; }
    .js-actions .js-primary:hover { background: var(--slate, #4a6580); border-color: var(--slate, #4a6580); }
    .js-spacer { flex: 1; }

    .js-contact-list { list-style: none; display: grid; gap: .6rem; margin: 0 0 1.5rem; padding: 0; }
    .js-contact-list li { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: .75rem 1rem; background: #fff; border-radius: 14px; }
    .js-contact-list span { font-family: var(--alt, sans-serif); font-weight: 700; font-size: .8rem; text-transform: uppercase; }
    .js-contact-list a { color: inherit; word-break: break-all; text-align: right; }

    .js-toast {
      position: fixed; left: 50%; bottom: 1.5rem;
      transform: translate(-50%, 20px);
      background: #000; color: #fff;
      padding: .7rem 1.2rem; border-radius: 999px;
      font-family: var(--alt, sans-serif);
      opacity: 0; pointer-events: none;
      transition: opacity .25s, transform .25s;
      z-index: 50;
    }
    .js-toast.show { opacity: 1; transform: translate(-50%, 0); }
  `;
  document.head.appendChild(style);

  
  const toast = document.createElement("div");
  toast.className = "js-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);

  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function fallbackCopy(text) {
    const t = document.createElement("textarea");
    t.value = text;
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    t.remove();
    return ok;
  }

  async function copyText(text) {
    let ok = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch (e) {
        ok = false;
      }
    }
    if (!ok) ok = fallbackCopy(text);
    showToast(ok ? "Email copied!" : "Hindi ma-copy. Kopyahin mo manually: " + text);
  }

 
  function makeModal(id, html) {
    const d = document.createElement("dialog");
    d.className = "js-modal";
    d.setAttribute("aria-labelledby", id + "-title");
    d.innerHTML = html;
    document.body.appendChild(d);
    // Click sa labas ng popup para isara
    d.addEventListener("click", (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      const inside =
        e.clientX >= r.left && e.clientX <= r.right &&
        e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) d.close();
    });
    return d;
  }

  
  const contactModal = makeModal(
    "js-contact",
    `
    <h3 id="js-contact-title">Get in Touch</h3>
    <p class="js-tech">Open for projects and opportunities.</p>
    <ul class="js-contact-list">
      <li><span>Email</span><a data-k="email"></a></li>
      <li><span>GitHub</span><a data-k="github" target="_blank" rel="noopener"></a></li>
      <li><span>LinkedIn</span><a data-k="linkedin" target="_blank" rel="noopener"></a></li>
    </ul>
    <div class="js-actions">
      <button type="button" class="js-btn js-primary js-copy">Copy email</button>
      <span class="js-spacer"></span>
      <button type="button" class="js-btn js-close">Close</button>
    </div>`
  );

  function setContactLink(key, href, text) {
    const a = $('[data-k="' + key + '"]', contactModal);
    a.href = href;
    a.textContent = text;
  }
  setContactLink("email", "mailto:" + CONTACT.email, CONTACT.email);
  setContactLink("github", CONTACT.github, CONTACT.github.replace(/^https?:\/\//, ""));
  setContactLink("linkedin", CONTACT.linkedin, CONTACT.linkedin.replace(/^https?:\/\//, ""));

  $(".js-copy", contactModal).addEventListener("click", () => copyText(CONTACT.email));
  $(".js-close", contactModal).addEventListener("click", () => contactModal.close());

  function openContact() {
    if (!contactModal.open) contactModal.showModal();
  }

  
  if (nav) {
    if (!$('a[href="index.html"]', nav)) {
      const home = document.createElement("a");
      home.textContent = "Home";
      home.href = "index.html";
      nav.prepend(home);
    }

    $$("a", nav).forEach((a) => {
      if (a.getAttribute("href") === page) a.setAttribute("aria-current", "page");
    });

    const contact = document.createElement("a");
    contact.textContent = "Contact";
    contact.href = "#contact";
    contact.addEventListener("click", (e) => {
      e.preventDefault();
      openContact();
    });
    nav.appendChild(contact);
  }

 
  let projectModal = null;

  if (cards.length) {
    projectModal = makeModal(
      "js-project",
      `
      <h3 id="js-project-title"></h3>
      <p class="js-tech"></p>
      <p class="js-desc"></p>
      <div class="js-actions">
        <a class="js-btn js-primary js-link" target="_blank" rel="noopener">View on GitHub</a>
        <button type="button" class="js-btn js-prev">Previous</button>
        <button type="button" class="js-btn js-next">Next</button>
        <span class="js-spacer"></span>
        <button type="button" class="js-btn js-close">Close</button>
      </div>`
    );

    const title = $("h3", projectModal);
    const tech = $(".js-tech", projectModal);
    const desc = $(".js-desc", projectModal);
    const link = $(".js-link", projectModal);
    let current = 0;

    function openProject(i) {
      current = (i + cards.length) % cards.length;
      const p = PROJECTS[current] || {};
      const card = cards[current];
      const techText = p.tech || (card.querySelector("p") ? card.querySelector("p").textContent : "");
      title.textContent = p.title || (card.querySelector("h2") ? card.querySelector("h2").textContent : "Project");
      tech.textContent = techText + "  ·  " + (current + 1) + " of " + cards.length;
      desc.textContent = p.desc || "";
      link.href = p.link || "#";
      if (!projectModal.open) projectModal.showModal();
    }

    cards.forEach((card, i) => {
      card.classList.add("js-clickable");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "js-btn";
      btn.textContent = "View project";
      card.appendChild(btn);
      card.addEventListener("click", () => openProject(i));
      card.addEventListener("animationend", () => {
        card.classList.remove("js-pulse");
        card.style.animationDelay = "";
      });
    });

    $(".js-prev", projectModal).addEventListener("click", () => openProject(current - 1));
    $(".js-next", projectModal).addEventListener("click", () => openProject(current + 1));
    $(".js-close", projectModal).addEventListener("click", () => projectModal.close());

    // Arrow keys para lumipat ng project
    document.addEventListener("keydown", (e) => {
      if (!projectModal.open) return;
      if (e.key === "ArrowRight") openProject(current + 1);
      if (e.key === "ArrowLeft") openProject(current - 1);
    });
  }


  const more = $(".more");
  const projectsSection = $("#projects");
  if (more && projectsSection) {
    more.addEventListener("click", (e) => {
      e.preventDefault();
      projectsSection.scrollIntoView({ behavior: "smooth", block: "center" });
      cards.forEach((c, i) => {
        c.classList.remove("js-pulse");
        void c.offsetWidth; // para ma-restart ang animation
        c.style.animationDelay = i * 120 + "ms";
        c.classList.add("js-pulse");
      });
    });
  }

  if (footer) {
    const mail = $('a[href^="mailto:"]', footer);
    const email = mail ? mail.getAttribute("href").replace("mailto:", "") : CONTACT.email;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "js-btn";
    btn.textContent = "Copy email";
    footer.appendChild(btn);
    btn.addEventListener("click", () => copyText(email));
  }
})();
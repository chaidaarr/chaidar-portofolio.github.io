(function () {
    "use strict";

    /* ------------------------------------------------------------------
       BAHASA / LANGUAGE
       - Teks Bahasa Indonesia ada langsung di index.html (default).
       - Teks Bahasa Inggris ada di kamus EN di bawah ini.
       Untuk mengubah teks, edit di salah satu tempat tersebut.
    ------------------------------------------------------------------- */
    var EN = {
        "meta.desc": "Personal portfolio of Chaidar - Information Systems & lopment",
        "menu.aria": "Open menu",

        "nav.home": "Home",
        "nav.about": "About",
        "nav.skills": "Skills",
        "nav.projects": "Projects",
        "nav.contact": "Contact",

        "hero.eyebrow": "WELCOME TO MY UNIVERSE",
        "hero.role": "INFORMATION SYSTEMS <span>•</span> WEB DEVELOPER",
        "hero.text": "I build information systems and websites with a focus on modern interfaces, great user experience, and digital solutions that are simple and effective.",
        "hero.btn1": "Explore My Work",
        "hero.btn2": "Let's Connect",
        "hero.btn3": "Download CV ↓",
        "hero.open": "Open to work",
        "profile.alt": "Chaidar profile photo",
        "profile.caption": "01 / PROFILE",

        "about.eyebrow": "01 — WHO I AM",
        "about.title": "ABOUT <span>ME.</span>",
        "about.chip": "Open to Work & Freelance",
        "about.h3": "THE PERSON<br>BEHIND THE CODE.",
        "about.p": "I'm an Information Systems graduate interested in website development, UI/UX design, and database management. I enjoy building applications, from understanding user needs all the way to a ready-to-use product, using tools such as Figma, Laravel, PHP, MySQL, HTML, CSS, and JavaScript. I'm currently open to job opportunities as well as freelance projects in web development.",
        "about.lead": "My approach is simple: <strong>clean design, useful systems, and meaningful experiences.</strong>",
        "info.field": "FIELD",
        "info.field.v": "Information Systems",
        "info.edu": "EDUCATION",
        "info.loc": "LOCATION",
        "info.status.v": "Open to Work",

        "skills.eyebrow": "02 — WHAT I USE",
        "skills.title": "SKILLS & <span>TOOLS.</span>",
        "sk.html": "Web Structure",
        "sk.css": "UI & Animation",
        "sk.js": "Interactive Web",
        "sk.php": "Backend Development",
        "sk.laravel": "PHP Framework",
        "sk.bootstrap": "CSS Framework",
        "sk.mysql": "Database",
        "sk.github": "Code Hosting",
        "sk.pma": "Database Admin",

        "hs.sub": "Technical abilities",
        "hs.analysis": "System Analysis",
        "hs.web": "Web Development",
        "hs.dbm": "Database Management",
        "hs.design": "System Design",
        "ss.sub": "Mindset & work habits",
        "ss.comm": "Communication",
        "ss.team": "Teamwork",
        "ss.problem": "Problem Solving",
        "ss.time": "Time Management",
        "ss.critical": "Critical Thinking",
        "ss.adapt": "Adaptability",
        "ss.detail": "Detail-Oriented",
        "ss.resp": "Responsible",

        "projects.eyebrow": "03 — SELECTED WORK",
        "projects.title": "PROJECT <span>ARCHIVE.</span>",
        "p1.title": "ChizyMarket — Shoe Shop Website",
        "p1.desc": "A shoe e-commerce website interface designed in Figma, covering the home page, product catalog, product details, wireframes, and an interactive prototype.",
        "p2.type": "WEB DEVELOPMENT",
        "p2.title": "KostBudi — Boarding House Website",
        "p2.desc": "A web-based boarding-house rental information site with a clear, responsive layout for presenting accommodation details.",
        "p3.title": "Puncak Becici — Tourism Website",
        "p3.desc": "A tourism website interface for Puncak Becici designed in Figma, from wireframes to a prototype that illustrates the user flow.",
        "p4.type": "INTERNSHIP",
        "p4.desc": "Internship (March–July 2025): analysis and design of a staff-management information system (DFD, ERD, and Figma interfaces). The work was published in the Amare journal (2025); the link goes to the author profile on Garuda.",
        "p5.type": "CAPSTONE PROJECT",
        "p5.desc": "Final project: a web-based employee attendance system with Location Based Service to validate attendance locations at Kecamatan Giritontro, Wonogiri Regency.",

        "contact.eyebrow": "04 — HAVE A PROJECT?",
        "contact.title": "LET'S<br><span>CONNECT.</span>",
        "contact.p": "Have an idea, a project, or want to talk about websites and information systems? Let's connect.",

        "footer.r": "BUILT WITH PASSION • DARK SKY EDITION"
    };

    var STORE_KEY = "chaidar-lang";

    function qsa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

    /* Remember the original (Indonesian) text so we can switch back */
    var items = [];
    qsa("[data-i18n]").forEach(function (el) {
        items.push({ el: el, key: el.getAttribute("data-i18n"), type: "text", id: el.textContent.replace(/\s+/g, " ").trim() });
    });
    qsa("[data-i18n-html]").forEach(function (el) {
        items.push({ el: el, key: el.getAttribute("data-i18n-html"), type: "html", id: el.innerHTML.replace(/\s+/g, " ").trim() });
    });
    qsa("[data-i18n-aria]").forEach(function (el) {
        items.push({ el: el, key: el.getAttribute("data-i18n-aria"), type: "aria-label", id: el.getAttribute("aria-label") });
    });
    qsa("[data-i18n-alt]").forEach(function (el) {
        items.push({ el: el, key: el.getAttribute("data-i18n-alt"), type: "alt", id: el.getAttribute("alt") });
    });

    var metaDesc = document.querySelector('meta[name="description"]');
    var metaDescId = metaDesc ? metaDesc.getAttribute("content") : "";
    var langButtons = qsa(".lang-switch button");

    function applyLang(lang) {
        var en = lang === "en";
        document.documentElement.lang = en ? "en" : "id";

        items.forEach(function (it) {
            var value = en ? EN[it.key] : it.id;
            if (value == null) return;
            if (it.type === "text") it.el.textContent = value;
            else if (it.type === "html") it.el.innerHTML = value;
            else it.el.setAttribute(it.type, value);
        });

        if (metaDesc) metaDesc.setAttribute("content", en ? EN["meta.desc"] : metaDescId);

        langButtons.forEach(function (btn) {
            var on = btn.getAttribute("data-lang") === lang;
            btn.classList.toggle("active", on);
            btn.setAttribute("aria-pressed", on ? "true" : "false");
        });

        try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
    }

    langButtons.forEach(function (btn) {
        btn.addEventListener("click", function () { applyLang(btn.getAttribute("data-lang")); });
    });

    var saved = null;
    try { saved = localStorage.getItem(STORE_KEY); } catch (e) { /* ignore */ }
    if (saved === "en") applyLang("en");

    /* ------------------------------------------------------------------
       NAVIGATION
    ------------------------------------------------------------------- */
    var navbar = document.getElementById("navbar");
    var menuToggle = document.getElementById("menuToggle");
    var navMenu = document.getElementById("navMenu");

    function setMenu(open) {
        navMenu.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    menuToggle.addEventListener("click", function () { setMenu(!navMenu.classList.contains("open")); });

    qsa(".nav-menu a").forEach(function (link) {
        link.addEventListener("click", function () { setMenu(false); });
    });

    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

    /* Navbar background after scrolling (throttled with rAF, passive listener) */
    var ticking = false;
    var scrolled = false;
    window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
            var now = window.scrollY > 30;
            if (now !== scrolled) {
                scrolled = now;
                navbar.classList.toggle("scrolled", now);
            }
            ticking = false;
        });
    }, { passive: true });

    /* ------------------------------------------------------------------
       REVEAL ON SCROLL + ACTIVE NAV LINK
    ------------------------------------------------------------------- */
    var reveals = qsa(".reveal");

    if ("IntersectionObserver" in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        reveals.forEach(function (el, i) {
            el.style.transitionDelay = Math.min(i * 30, 200) + "ms";
            revealObserver.observe(el);
        });

        var sections = qsa("main section[id]");
        var navLinks = qsa(".nav-menu a");
        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                navLinks.forEach(function (link) {
                    link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
                });
            });
        }, { rootMargin: "-35% 0px -55% 0px" });

        sections.forEach(function (s) { sectionObserver.observe(s); });
    } else {
        reveals.forEach(function (el) { el.classList.add("visible"); });
    }
})();

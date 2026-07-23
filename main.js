/* Ramtenki Srikanth — Portfolio interactions */

(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Nav scroll + mobile ---------- */
  const nav = document.querySelector(".nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelectorAll(".nav-links a");

  const onScrollNav = () => {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Active section indicator ---------- */
  const sections = document.querySelectorAll("section[id]");
  const setActiveLink = () => {
    const y = window.scrollY + 120;
    let current = "home";
    sections.forEach((sec) => {
      if (sec.offsetTop <= y) current = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.dataset.section === current);
    });
  };
  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- Typewriter ---------- */
  const titles = [
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Explainable AI",
    "Generative AI",
  ];
  const typeEl = document.getElementById("typewriter");

  if (typeEl && !prefersReduced) {
    let ti = 0;
    let ci = 0;
    let deleting = false;

    const tick = () => {
      const word = titles[ti];
      if (!deleting) {
        ci++;
        typeEl.textContent = word.slice(0, ci);
        if (ci === word.length) {
          deleting = true;
          setTimeout(tick, 1600);
          return;
        }
        setTimeout(tick, 70);
      } else {
        ci--;
        typeEl.textContent = word.slice(0, ci);
        if (ci === 0) {
          deleting = false;
          ti = (ti + 1) % titles.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 40);
      }
    };
    tick();
  } else if (typeEl) {
    typeEl.textContent = titles[0];
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReduced) {
    revealEls.forEach((el) => el.classList.add("visible"));
  } else if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Keyword chips ---------- */
  document.querySelectorAll(".keyword").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".keyword").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  /* ---------- 3D tilt cards ---------- */
  const tiltEls = document.querySelectorAll("[data-tilt]");

  const applyTilt = (el, e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    const rotY = ((x - midX) / midX) * 8;
    const rotX = ((midY - y) / midY) * 8;
    el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02,1.02,1.02)`;
  };

  const resetTilt = (el) => {
    el.style.transform = "perspective(900px) rotateX(0) rotateY(0) scale3d(1,1,1)";
  };

  if (!prefersReduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    tiltEls.forEach((el) => {
      el.style.transition = "transform 0.15s ease-out, border-color 0.3s, box-shadow 0.3s";
      el.addEventListener("mousemove", (e) => applyTilt(el, e));
      el.addEventListener("mouseleave", () => resetTilt(el));
    });
  }

  /* ---------- Portrait parallax ---------- */
  const stage = document.getElementById("portraitStage");
  if (stage && !prefersReduced && window.matchMedia("(hover: hover)").matches) {
    const hero = document.querySelector(".hero");
    hero?.addEventListener("mousemove", (e) => {
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      stage.style.transform = `rotateY(${dx * 10}deg) rotateX(${-dy * 8}deg)`;
    });
    hero?.addEventListener("mouseleave", () => {
      stage.style.transform = "rotateY(0) rotateX(0)";
    });
  }

  /* ---------- Pipeline pulse animation ---------- */
  const pipeNodes = document.querySelectorAll(".pipe-node");
  if (pipeNodes.length && !prefersReduced) {
    let step = 0;
    setInterval(() => {
      pipeNodes.forEach((n, i) => {
        n.style.borderColor = i === step ? "rgba(34,211,238,0.7)" : "";
        n.style.boxShadow = i === step ? "0 0 24px rgba(34,211,238,0.25)" : "";
      });
      step = (step + 1) % pipeNodes.length;
    }, 1200);
  }

  /* ---------- Particle canvas ---------- */
  const canvas = document.getElementById("particles");
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let particles = [];
    let raf = 0;
    let mouse = { x: null, y: null };

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(70, Math.floor((w * h) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.4,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        if (mouse.x != null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            p.x -= dx * 0.01;
            p.y -= dy * 0.01;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(34, 211, 238, 0.55)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.18 * (1 - d / 110)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        raf = requestAnimationFrame(draw);
      }
    });
  }

  /* ---------- Contact form (mailto fallback) ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      if (status) {
        status.textContent = "Please fill in all fields.";
        status.classList.add("error");
      }
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      if (status) {
        status.textContent = "Please enter a valid email address.";
        status.classList.add("error");
      }
      return;
    }

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    const sub = encodeURIComponent(`[Portfolio] ${subject}`);
    window.location.href = `mailto:srikanthramtenki9@gmail.com?subject=${sub}&body=${body}`;

    if (status) {
      status.classList.remove("error");
      status.textContent = "Opening your email client…";
    }
    form.reset();
  });
})();

/* ============================================================
   Nick P. Gesta JR. — WordPress Developer Portfolio
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navbar scroll state ---------- */
  var navbar = document.getElementById("navbar");
  var backTop = document.getElementById("backTop");

  function onScroll() {
    var y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 40);
    if (backTop) backTop.classList.toggle("show", y > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  function closeMenu() {
    if (!navLinks) return;
    navLinks.classList.remove("open");
    if (navToggle) navToggle.classList.remove("open");
    navToggle && navToggle.setAttribute("aria-label", "Open menu");
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }
  navLinks && navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  /* ---------- Scrollspy (active nav link) ---------- */
  var sections = document.querySelectorAll("section[id]");
  var navAnchors = document.querySelectorAll(".nav-links a");

  function scrollspy() {
    var pos = window.scrollY + 120;
    var current = "home";
    sections.forEach(function (sec) {
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        current = sec.id;
      }
    });
    navAnchors.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", scrollspy, { passive: true });
  scrollspy();

  /* ---------- Typing effect ---------- */
  var typedEl = document.getElementById("typed");
  if (typedEl) {
    var words = ["WordPress Websites", "Custom Themes", "WooCommerce Stores", "Custom Plugins", "Blazing-Fast Sites"];
    var wi = 0, ci = 0, deleting = false;

    (function type() {
      var word = words[wi];
      typedEl.textContent = word.slice(0, ci);
      if (!deleting) {
        ci++;
        if (ci > word.length) { deleting = true; setTimeout(type, 1600); return; }
        setTimeout(type, 90);
      } else {
        ci--;
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
        setTimeout(type, 45);
      }
    })();
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll("[data-count]");

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1800;
    var start = null;

    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Reveal on scroll + skills bars ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  var skillBars = document.querySelectorAll(".skill b");

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      el.classList.add("visible");
      if (el.classList.contains("skill")) {
        var level = el.getAttribute("data-level");
        el.querySelector("b").style.width = level + "%";
      }
      io.unobserve(el);
    });
  }, { threshold: 0.25 });

  document.querySelectorAll(".skill").forEach(function (s) {
    s.classList.add("reveal");
    io.observe(s);
  });
  revealEls.forEach(function (el) { io.observe(el); });

  /* Counters observer */
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      cio.unobserve(entry.target);
    });
  }, { threshold: 0.6 });
  counters.forEach(function (c) { cio.observe(c); });

  /* ---------- Portfolio filter ---------- */
  var filters = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll(".work-card");

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (f) { f.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      cards.forEach(function (card) {
        var match = f === "all" || card.getAttribute("data-category") === f;
        card.style.display = match ? "" : "none";
        if (match) card.classList.add("reveal", "visible");
      });
    });
  });

  /* ---------- Testimonials slider ---------- */
  var track = document.getElementById("slideTrack");
  var prevBtn = document.getElementById("prevSlide");
  var nextBtn = document.getElementById("nextSlide");
  var slides = document.querySelectorAll(".slide");
  var index = 0;

  function showSlide(i) {
    if (!track) return;
    var count = slides.length;
    index = (i + count) % count;
    track.style.transform = "translateX(" + -index * 100 + "%)";
  }
  function prevSlide() { showSlide(index - 1); }
  function nextSlide() { showSlide(index + 1); }

  if (track) {
    track.style.display = "flex";
    track.style.transition = "transform 0.5s ease";
    slides.forEach(function (s) { s.style.minWidth = "100%"; s.style.paddingInline = "0.4rem"; });
    showSlide(0);
  }
  prevBtn && prevBtn.addEventListener("click", prevSlide);
  nextBtn && nextBtn.addEventListener("click", nextSlide);

  /* Auto-advance */
  var autoTimer;
  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(nextSlide, 6000);
  }
  if (track) resetAuto();

  /* Touch swipe */
  if (track) {
    var startX = 0;
    track.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) { dx < 0 ? nextSlide() : prevSlide(); resetAuto(); }
    }, { passive: true });
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById("contactForm");
  var sendBtn = document.getElementById("sendBtn");
  var statusEl = document.getElementById("formStatus");

  function setInvalid(input, bad) {
    input.classList.toggle("invalid", bad);
    return !bad;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("name");
      var email = document.getElementById("email");
      var message = document.getElementById("message");

      var ok = true;
      ok = setInvalid(name, !name.value.trim()) && ok;
      ok = setInvalid(email, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) && ok;
      ok = setInvalid(message, !message.value.trim()) && ok;

      if (!ok) {
        if (statusEl) { statusEl.textContent = "Please fill in the highlighted fields."; statusEl.className = "form-status err"; }
        return;
      }

      sendBtn.classList.add("loading");
      if (statusEl) { statusEl.textContent = ""; statusEl.className = "form-status"; }

      /* Simulated submit — wire this up to your mail service / Formspree endpoint */
      setTimeout(function () {
        sendBtn.classList.remove("loading");
        if (statusEl) {
          statusEl.textContent = "Thanks, " + name.value.trim() + "! Your message has been sent. I'll reply within 24 hours.";
          statusEl.className = "form-status ok";
        }
        form.reset();
      }, 1500);
    });

    form.querySelectorAll("input, textarea").forEach(function (input) {
      input.addEventListener("input", function () { input.classList.remove("invalid"); });
    });
  }

  /* ---------- Back to top ---------- */
  backTop && backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

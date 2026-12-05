/* ==========================================================================
   CAVITE STATE UNIVERSITY — SCRIPT
   Small, independent features. Each block can be removed on its own.
   ========================================================================== */

// Tell the CSS that JavaScript is running (enables the reveal animations)
document.documentElement.classList.add("js");

// True when the visitor asked their system for less motion
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* --------------------------------------------------------------------------
   1. NAVBAR: solid background after scrolling a little
   -------------------------------------------------------------------------- */
const nav = document.getElementById("nav");

function updateNav() {
  nav.classList.toggle("is-scrolled", window.scrollY > 40);
}
updateNav();
window.addEventListener("scroll", updateNav, { passive: true });


/* --------------------------------------------------------------------------
   2. MOBILE MENU: open / close with the hamburger button
   -------------------------------------------------------------------------- */
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen);
  nav.classList.add("is-scrolled");
});

// Close the menu after tapping a link
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", false);
  });
});


/* --------------------------------------------------------------------------
   3. SCROLL PARALLAX
   Every .layer with data-speed moves slower than the page as its scene
   scrolls away. Bigger number = farther away = moves less with the page.
   -------------------------------------------------------------------------- */
const scenes = document.querySelectorAll(".scene");

function updateParallax() {
  scenes.forEach((scene) => {
    const top = scene.getBoundingClientRect().top;
    if (top > 0) return;                       // scene not scrolled past yet
    const scrolled = -top;                     // pixels scrolled into this scene

    scene.querySelectorAll(".layer[data-speed]").forEach((layer) => {
      const speed = parseFloat(layer.dataset.speed);
      layer.style.setProperty("--py", (scrolled * speed) + "px");
    });
  });
}

if (!reduceMotion) {
  window.addEventListener("scroll", () => requestAnimationFrame(updateParallax), { passive: true });
  updateParallax();
}


/* --------------------------------------------------------------------------
   4. MOUSE PARALLAX (hero only)
   Layers with data-depth follow the mouse a little.
   -------------------------------------------------------------------------- */
const hero = document.getElementById("home");
const heroLayers = hero.querySelectorAll(".layer[data-depth]");

if (!reduceMotion) {
  hero.addEventListener("mousemove", (event) => {
    // -0.5 (left/top) to 0.5 (right/bottom)
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;

    heroLayers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth);
      layer.style.setProperty("--mx", (-x * depth) + "px");
      layer.style.setProperty("--my", (-y * depth * 0.5) + "px");
    });
  });
}


/* --------------------------------------------------------------------------
   5. REVEAL ON SCROLL
   Adds .is-visible to each .reveal element when it enters the screen.
   -------------------------------------------------------------------------- */
const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);   // animate only once
    }
  });
}, { threshold: 0.15 });

revealItems.forEach((item, i) => {
  // Small stagger so cards in a row appear one after another
  item.style.transitionDelay = (i % 4) * 0.08 + "s";
  revealObserver.observe(item);
});


/* --------------------------------------------------------------------------
   6. NUMBER COUNTERS (Growth chapter)
   Counts from 0 to data-count when the stats appear.
   -------------------------------------------------------------------------- */
function countUp(el) {
  const target = parseInt(el.dataset.count, 10);
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";
  const duration = 1600;                       // milliseconds
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // slows down at the end
    el.textContent = prefix + Math.round(target * eased).toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      if (!reduceMotion) countUp(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));


/* --------------------------------------------------------------------------
   7. CAMPUS SLIDER: arrow buttons
   -------------------------------------------------------------------------- */
const track = document.getElementById("campusTrack");

document.getElementById("campusNext").addEventListener("click", () => {
  track.scrollBy({ left: track.clientWidth * 0.8 });
});
document.getElementById("campusPrev").addEventListener("click", () => {
  track.scrollBy({ left: -track.clientWidth * 0.8 });
});


/* --------------------------------------------------------------------------
   8. CAMPUS PHOTOS: hide a photo that fails to load
   The illustrated placeholder behind it then shows instead.
   -------------------------------------------------------------------------- */
document.querySelectorAll(".campus__img img").forEach((img) => {
  img.addEventListener("error", () => img.remove());
});


/* --------------------------------------------------------------------------
   9. ACTIVE MENU LINK: underline the section you are viewing
   -------------------------------------------------------------------------- */
const navLinks = document.querySelectorAll(".nav__link");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));


/* --------------------------------------------------------------------------
   10. FOOTER YEAR
   -------------------------------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();

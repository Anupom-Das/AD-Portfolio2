
/* ==============================
   ANUPOM DAS - PORTFOLIO JS
================================ */

// PRELOADER
window.addEventListener("load", function () {
  const preloader = document.getElementById("preloader");

  setTimeout(() => {
    preloader.classList.add("hide");
  }, 500);
});


// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("show");

  menuBtn.textContent = navLinks.classList.contains("show")
    ? "✕"
    : "☰";
});


// CLOSE MOBILE MENU AFTER CLICK
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuBtn.textContent = "☰";
  });
});


// DARK / LIGHT THEME
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light-theme");

  const isLight = document.body.classList.contains("light-theme");

  themeBtn.textContent = isLight ? "☀" : "☾";

  localStorage.setItem("portfolioTheme", isLight ? "light" : "dark");
});


// LOAD SAVED THEME
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  themeBtn.textContent = "☀";
}


// TYPING ANIMATION
const typingText = document.getElementById("typingText");

const roles = [
  "Web Developer",
  "CSTE Graduate",
  "Data Management Enthusiast",
  "Problem Solver",
  "Academic Instructor"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    typingText.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    typingText.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, deleting ? 45 : 100);
}

typeEffect();


// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
  ".section-heading, .about-text, .stat-card, " +
  ".timeline-item, .project-card, .skill-card, " +
  ".experience-card, .course-card, .achievement-card, " +
  ".contact-info, .contact-form"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach(element => {
  revealObserver.observe(element);
});


// FOOTER CURRENT YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();


// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    alert("Please fill in all fields.");
    return;
  }

  const emailBody =
    "Name: " + name + "%0D%0A" +
    "Email: " + email + "%0D%0A%0D%0A" +
    "Message: " + encodeURIComponent(message);

  const mailtoLink =
    "mailto:anupomdas636@gmail.com" +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + emailBody;

  window.location.href = mailtoLink;

  document.getElementById("formNote").textContent =
    "Your email application should open with the message.";
});


// NAVBAR ACTIVE SECTION
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    link.style.color = "";

    if (link.getAttribute("href") === "#" + currentSection) {
      link.style.color = "var(--primary)";
    }
  });
});

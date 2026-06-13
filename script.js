// =========================
// FAQ ACCORDION
// =========================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    faqItems.forEach((faq) => {
      if (faq !== item) {
        faq.classList.remove("active");
      }
    });

    item.classList.toggle("active");
  });
});

// =========================
// SCROLL REVEAL
// =========================

const revealElements = document.querySelectorAll(
  ".feature-card, .stat-card, .review-card",
);

function revealOnScroll() {
  revealElements.forEach((el) => {
    const windowHeight = window.innerHeight;

    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
}

revealElements.forEach((el) => {
  el.style.opacity = "0";

  el.style.transform = "translateY(50px)";

  el.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// =========================
// COUNTER ANIMATION
// =========================

const counters = document.querySelectorAll(".stat-card h2");

let started = false;

function runCounters() {
  if (started) return;

  const statsSection = document.querySelector("#stats");

  const top = statsSection.getBoundingClientRect().top;

  if (top < window.innerHeight - 100) {
    started = true;

    counters.forEach((counter) => {
      const target = counter.innerText;

      let finalValue = parseInt(target);

      if (isNaN(finalValue)) return;

      let count = 0;

      const speed = finalValue / 80;

      const updateCounter = () => {
        if (count < finalValue) {
          count += speed;

          counter.innerText = Math.ceil(count);

          setTimeout(updateCounter, 20);
        } else {
          counter.innerText = target;
        }
      };

      updateCounter();
    });
  }
}

window.addEventListener("scroll", runCounters);

// =========================
// BUTTON HOVER EFFECT
// =========================

const buttons = document.querySelectorAll(
  ".btn-primary, .btn-secondary, .nav-btn",
);

buttons.forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "translateY(-4px)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translateY(0)";
  });
});

// =========================
// NAVBAR SHADOW
// =========================

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 5px 25px rgba(0,0,0,.3)";
  } else {
    navbar.style.boxShadow = "none";
  }
});

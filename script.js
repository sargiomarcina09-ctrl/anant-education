const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const popup = document.querySelector("[data-popup]");
const openPopupButtons = document.querySelectorAll("[data-open-popup]");
const closePopupButtons = document.querySelectorAll("[data-close-popup]");
const forms = document.querySelectorAll(".inquiry-form");
const heroMedia = document.querySelector(".hero-media");
const header = document.querySelector(".site-header");
const interactiveCards = document.querySelectorAll(".review-card, .achievement-card, .trust-item");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 45, 260)}ms`;
});

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.target);
      const duration = 1300;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.5 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const openPopup = () => {
  popup.classList.add("is-open");
};

const closePopup = () => {
  popup.classList.remove("is-open");
};

openPopupButtons.forEach((button) => button.addEventListener("click", openPopup));
closePopupButtons.forEach((button) => button.addEventListener("click", closePopup));

popup.addEventListener("click", (event) => {
  if (event.target === popup) closePopup();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closePopup();
});

forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    closePopup();
    alert("Thank you. The Anant Education admissions team will contact you shortly.");
    form.reset();
  });
});

window.addEventListener("scroll", () => {
  if (!heroMedia) return;
  const offset = Math.min(window.scrollY * 0.18, 90);
  heroMedia.style.setProperty("--parallax", `${offset}px`);
  header.classList.toggle("is-scrolled", window.scrollY > 24);
});

window.addEventListener("mousemove", (event) => {
  document.body.style.setProperty("--mouse-x", `${event.clientX}px`);
  document.body.style.setProperty("--mouse-y", `${event.clientY}px`);
});

interactiveCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const bounds = card.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    card.style.setProperty("--card-x", `${x}%`);
    card.style.setProperty("--card-y", `${y}%`);
  });
});

setTimeout(openPopup, 5500);

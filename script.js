const header = document.getElementById("siteHeader");
const toggleHeader = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 12);
};
toggleHeader();
window.addEventListener("scroll", toggleHeader, { passive: true });

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function createEmbers(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const nodes = [];
  for (let i = 0; i < count; i += 1) {
    const size = 2 + Math.random() * 4;
    const ember = document.createElement("span");
    ember.className = "ember";
    ember.style.left = `${Math.random() * 100}%`;
    ember.style.bottom = `-${Math.random() * 30}px`;
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    ember.style.animationDuration = `${6 + Math.random() * 8}s`;
    ember.style.animationDelay = `${Math.random() * 8}s`;
    ember.style.setProperty("--drift", `${(Math.random() - 0.5) * 80}px`);
    nodes.push(ember);
  }
  container.replaceChildren(...nodes);
}
createEmbers("heroEmbers", 36);
createEmbers("finalEmbers", 28);

const revealItems = document.querySelectorAll(".card, .stats article, .two-col > div, .section h2, .section-copy");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal", "visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);
revealItems.forEach((item) => {
  item.classList.add("reveal");
  revealObserver.observe(item);
});

document.querySelectorAll(".email-capture").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = form.querySelector("input[type='email']");
    if (!input || !input.value.includes("@")) {
      alert("Hmm, that email doesn't look right");
      return;
    }
    alert("You're on the list. We'll let you know the moment FantaC opens its doors.");
    input.value = "";
  });
});

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

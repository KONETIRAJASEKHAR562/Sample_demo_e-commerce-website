import { products } from "./data/mockData.js";
import {
  Navbar,
  SearchBar,
  Footer,
} from "./components/ui-components.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

const initNavbar = () => {
  mount("[data-component='navbar']", Navbar());
  mount("[data-component='search']", SearchBar());
};

const initFooter = () => {
  mount("[data-component='footer']", Footer());
};

const initThemeToggle = () => {
  const root = document.documentElement;
  const stored = localStorage.getItem("preferred-theme");
  if (stored) root.dataset.theme = stored;
  document.addEventListener("click", (evt) => {
    const toggle = evt.target.closest("[data-toggle-theme]");
    if (!toggle) return;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("preferred-theme", next);
  });
};

const initSearch = () => {
  const input = document.querySelector("#smart-search");
  const suggestions = document.querySelector("#search-suggestions");
  if (!input || !suggestions) return;

  const renderSuggestions = (query = "") => {
    if (!query.trim()) {
      suggestions.innerHTML = "";
      suggestions.classList.remove("visible");
      return;
    }
    const matches = products
      .filter((product) => product.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 5);
    suggestions.innerHTML = matches
      .map(
        (product) => `
          <button role="option" data-id="${product.id}">
            <div>
              <strong>${product.name}</strong>
              <span>${product.brand}</span>
            </div>
            <span>${product.badge}</span>
          </button>
        `
      )
      .join("");
    suggestions.classList.toggle("visible", matches.length > 0);
  };

  input.addEventListener("input", (event) => renderSuggestions(event.target.value));
  document.addEventListener("click", (event) => {
    if (event.target.closest("#search-suggestions button")) {
      const id = event.target.closest("button").dataset.id;
      window.location.href = `product.html?id=${id}`;
    }
    if (event.target.closest("[data-clear-search]")) {
      input.value = "";
      renderSuggestions("");
    }
  });
};

const initAnimations = () => {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }
  gsap.utils.toArray(".glass").forEach((card) => {
    gsap.from(card, {
      opacity: 0,
      y: 32,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
      },
    });
  });
};

const initMicroInteractions = () => {
  document.addEventListener("mouseenter", (event) => {
    if (event.target.matches(".product-card")) {
      event.target.classList.add("active");
    }
  }, true);
  document.addEventListener("mouseleave", (event) => {
    if (event.target.matches(".product-card")) {
      event.target.classList.remove("active");
    }
  }, true);
};

export const initGlobalUI = () => {
  initNavbar();
  initFooter();
  initThemeToggle();
  initSearch();
  initMicroInteractions();
  requestAnimationFrame(initAnimations);
};


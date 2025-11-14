import { initGlobalUI } from "../app.js";
import { AdminDashboard, ProductGrid } from "../components/ui-components.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

export const initAdmin = () => {
  initGlobalUI();
  mount("[data-section='admin']", AdminDashboard());
  mount("[data-section='trending']", ProductGrid("Live offers", "Monitor campaigns"));
};


import { initGlobalUI } from "../app.js";
import { CompareSection, ProductGrid } from "../components/ui-components.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

export const initCompare = () => {
  initGlobalUI();
  mount("[data-section='compare']", CompareSection());
  mount("[data-section='recommend']", ProductGrid("Suggested alternatives", "AI-curated swaps"));
};


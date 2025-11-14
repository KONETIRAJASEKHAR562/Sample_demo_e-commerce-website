import { initGlobalUI } from "../app.js";
import { AuthPanels } from "../components/ui-components.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

export const initAuth = () => {
  initGlobalUI();
  mount("[data-section='auth']", AuthPanels());
};


import { initGlobalUI } from "../app.js";
import { CartOverview, RecentlyViewed } from "../components/ui-components.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

export const initCart = () => {
  initGlobalUI();
  mount("[data-section='cart']", CartOverview());
  mount("[data-section='recent']", RecentlyViewed());
};


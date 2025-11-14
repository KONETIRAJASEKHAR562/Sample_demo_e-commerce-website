import { initGlobalUI } from "../app.js";
import { OrderTracking, ProductGrid } from "../components/ui-components.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

export const initOrders = () => {
  initGlobalUI();
  mount("[data-section='orders']", OrderTracking());
  mount("[data-section='recommend']", ProductGrid("Based on your orders", "Personalized by AI"));
};


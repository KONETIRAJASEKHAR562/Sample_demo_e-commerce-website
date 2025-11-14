import { initGlobalUI } from "../app.js";
import { CheckoutFlow, OrderTracking } from "../components/ui-components.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

export const initCheckout = () => {
  initGlobalUI();
  mount("[data-section='checkout']", CheckoutFlow());
  mount("[data-section='tracking']", OrderTracking());
};


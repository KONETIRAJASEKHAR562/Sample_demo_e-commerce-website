import { initGlobalUI } from "../app.js";
import {
  ProfileSection,
  OrderTracking,
  WishlistSection,
} from "../components/ui-components.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

export const initProfile = () => {
  initGlobalUI();
  mount("[data-section='profile']", ProfileSection());
  mount("[data-section='tracking']", OrderTracking());
  mount("[data-section='wishlist']", WishlistSection());
};


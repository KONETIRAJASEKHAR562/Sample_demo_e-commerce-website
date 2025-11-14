import { initGlobalUI } from "../app.js";
import { WishlistSection, RecentlyViewed } from "../components/ui-components.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

export const initWishlist = () => {
  initGlobalUI();
  mount("[data-section='wishlist']", WishlistSection());
  mount("[data-section='recent']", RecentlyViewed());
};


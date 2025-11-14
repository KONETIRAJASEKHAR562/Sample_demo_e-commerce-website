import { initGlobalUI } from "../app.js";
import {
  Hero,
  CategoryShowcase,
  ProductGrid,
  BrandPromotion,
  DealsSection,
  RecentlyViewed,
} from "../components/ui-components.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

export const initHome = () => {
  initGlobalUI();
  mount("[data-section='hero']", Hero());
  mount("[data-section='categories']", CategoryShowcase());
  mount("[data-section='trending']", ProductGrid("Trending now", "Editors’ picks"));
  mount("[data-section='brand']", BrandPromotion());
  mount("[data-section='deals']", DealsSection());
  mount("[data-section='recent']", RecentlyViewed());
};


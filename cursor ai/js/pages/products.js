import { initGlobalUI } from "../app.js";
import {
  ProductFilters,
  ProductGrid,
} from "../components/ui-components.js";
import { products } from "../data/mockData.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

const renderListing = () => {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  const filtered = category
    ? products.filter((product) => product.category === category)
    : products;
  mount("[data-section='filters']", ProductFilters());
  mount(
    "[data-section='listing']",
    ProductGrid("Curated catalog", "Filter & sort premium picks", filtered)
  );
};

export const initProducts = () => {
  initGlobalUI();
  renderListing();
};


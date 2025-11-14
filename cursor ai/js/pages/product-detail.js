import { initGlobalUI } from "../app.js";
import { products } from "../data/mockData.js";
import {
  ProductDetail,
  ProductGrid,
  RecentlyViewed,
} from "../components/ui-components.js";

const mount = (selector, template) => {
  const target = document.querySelector(selector);
  if (target) target.innerHTML = template;
};

const findProduct = () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  return products.find((product) => product.id === id) ?? products[0];
};

export const initProductDetail = () => {
  initGlobalUI();
  const product = findProduct();
  mount("[data-section='detail']", ProductDetail(product));
  mount("[data-section='related']", ProductGrid("You may also like", "Paired by stylists"));
  mount("[data-section='recent']", RecentlyViewed());
};


import productScreen from "./images/exploration-product.png";
import categoryScreen from "./images/exploration-category.png";
import hybridScreen from "./images/exploration-hybrid.png";

export const approaches = [
  { image: productScreen, alt: "Product-first grocery screen with horizontally arranged categories above large product cards", title: "Product-first", summary: "More space for products, but switching between many categories can become less convenient." },
  { image: categoryScreen, alt: "Category-first grocery screen with a visual grid of departments", title: "Category-first", summary: "Organized product discovery, but introduces additional navigation steps." },
  { image: hybridScreen, alt: "Grocery screen with a persistent category sidebar beside a compact two-column product grid", title: "Persistent categories", summary: "Categories stay accessible while browsing, but the sidebar narrows product cards." },
];

export const decisions = [
  { title: "Persistent category navigation", detail: "Switch categories without leaving the product listing.", area: "rail", point: [68, 179] },
  { title: "Easy product comparison", detail: "Compare more products at a glance in the two-column grid.", area: "grid", point: [342, 470] },
  { title: "Clear pricing hierarchy", detail: "Find selling prices, discounts and pack sizes quickly.", area: "price", point: [275, 354] },
  { title: "Inline quantity controls", detail: "Add products and adjust quantities from the listing.", area: "quantity", point: [202, 573] },
  { title: "Accessible floating cart", detail: "Open the cart without losing your place in the catalogue.", area: "cart", point: [279, 731] },
];

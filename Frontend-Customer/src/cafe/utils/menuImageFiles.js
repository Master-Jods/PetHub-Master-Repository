function normalizeKey(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export const assetEntries = [
  ["Americano (Hot)", "Americano (Hot).jpg"],
  ["Americano (Iced)", "Americano (Iced).jpg"],
  ["Baked Macaroni", "NEW FOOD/Baked Macaroni.jpg"],
  ["Blueberry Soda", "Blueberry Soda.jpg"],
  ["Chicken Fillet with Rice", "NEW FOOD/Breaded Chicken Fillet with Rice.jpg"],
  ["Burger Steak with Rice", "NEW FOOD/Burger Steak With Rice.jpg"],
  ["Caramel Macchiato Frappe", "Caramel Macchiato Frappe.jpg"],
  ["Caramel Macchiato", "coffee.png"],
  ["Cafe Latte", "coffee.png"],
  ["Cafe Latte iced", "coffee.png"],
  ["Cafe Latte hot", "coffee.png"],
  ["Cheesy Beef Burger", "NEW FOOD/Cheesy Beef Burger.jpg"],
  ["Chicken Alfredo Pasta", "NEW FOOD/Chicken Alfredo Pasta.jpg"],
  ["Chicken Cordon Bleu with Rice", "NEW FOOD/Chicken Cordon Bleu with Rice.jpg"],
  ["Chicken Macaroni Salad", "NEW FOOD/Chicken Macaroni Salad.jpg"],
  ["Chicken Popcorn", "NEW FOOD/Chicken Popcorn.jpg"],
  ["Chicken Poppers with Rice", "NEW FOOD/Chicken poppers with Rice.webp"],
  ["Choco Java Chip Frappe", "Choco Java Chip Frappe.jpg"],
  ["Cloud Americano", "ICED COFFEE/Cloud Americano.jpg"],
  ["Cloud Americano iced", "ICED COFFEE/Cloud Americano.jpg"],
  ["coffee", "coffee.png"],
  ["Creamy Carbonara", "Creamy Carbonara.jpg"],
  ["Creamy Tuna Pesto", "Creamy Tuna Pesto.jpg"],
  ["Fish & Fries (good for sharing)", "sourced/Fish & Fries (good for sharing).jpg"],
  ["Four Seasons", "Four Seasons.jpg"],
  ["frappe", "frappe.png"],
  ["Green Apple Soda", "Green Apple Soda.jpg"],
  ["Grilled Cheese Sandwich", "Grilled Cheese Sandwich.jpg"],
  ["Hot Chocolate", "Hot Chocolate.jpg"],
  ["hot", "hot.png"],
  ["Homemade Pork Embotido with Rice", "NEW FOOD/Homemade Pork Embotido With Rice.jpg"],
  ["Homemade Pork Siomai (4pcs)", "sourced/Homemade Pork Siomai (4pcs).jpg"],
  ["Homemade Pork Siomai (4pcs) with Rice", "sourced/Homemade Pork Siomai (4pcs) with Rice.jpg"],
  ["Hungarian Sausage with Rice", "sourced/Hungarian Sausage with Rice.jpg"],
  ["husky-logo", "husky-logo.jpg"],
  ["Iced Choco Milk", "Iced Choco Milk.jpg"],
  ["Iced Cocoa Tiramisu", "ICED COFFEE/Iced Cocoa Tiramisu.jpg"],
  ["Iced Coconut Latte", "ICED COFFEE/Iced Coconut Latte.webp"],
  ["Iced Matcha Latte", "ICED COFFEE/Iced matcha latte.webp"],
  ["Iced Mocha Latte", "ICED COFFEE/Iced mocha latte.jpg"],
  ["Iced Vanilla Latte", "ICED COFFEE/Iced Vanilla Latte.jpg"],
  ["logo", "logo.png"],
  ["Matcha Latte", "HOT COFFEE/matcha latte.jpg"],
  ["Matcha Latte hot", "HOT COFFEE/matcha latte.jpg"],
  ["Matcha Frappe", "Matcha Frappe.jpg"],
  ["pattern", "pattern.png"],
  ["pet1", "pet1.jpg"],
  ["pet2", "pet2.jpg"],
  ["pet3", "pet3.jpg"],
  ["profile", "profile.png"],
  ["ricemeal", "ricemeal.png"],
  ["sandwiches", "sandwiches.png"],
  ["soda", "soda.png"],
  ["Spanish Latte", "ICED COFFEE/Spanish Latte.jpg"],
  ["Spanish Latte hot", "HOT COFFEE/Spanish Latte.jpg"],
  ["Spanish Latte iced", "ICED COFFEE/Spanish Latte.jpg"],
  ["Strawberry Frappe", "Strawberry Frappe.jpg"],
  ["Strawberry Milk", "Strawberry Milk.jpg"],
  ["Strawberry Soda", "Strawberry Soda.jpg"],
  ["Toasted Cheesy Hungarian Sandwich", "Toasted Cheesy Hungarian Sandwich.jpg"],
  ["Toasted Tuna Sandwich", "NEW FOOD/Toasted Tuna Sandwich.webp"],
  // payment/brand assets
  ["bdo", "BDO.webp"],
  ["gcash", "GCASH.webp"],
  ["maribank", "MARIBANK.webp"],
  ["qrph", "QRPH.webp"],
].map(([label, url]) => ({ key: normalizeKey(label), url }));

const urlByKey = new Map(assetEntries.map((entry) => [entry.key, entry.url]));

function bestContainsMatch(nameKey) {
  if (!nameKey) return null;

  let best = null;
  for (const entry of assetEntries) {
    if (!entry.key.includes(nameKey)) continue;
    if (!best || entry.key.length < best.key.length) best = entry;
  }
  return best?.url || null;
}

export function resolveMenuItemImageFile(itemName, categoryName = "") {
  const nameKey = normalizeKey(itemName);
  if (!nameKey) return null;

  const categoryKey = normalizeKey(categoryName);
  const variant = categoryKey.includes("iced") ? "iced" : categoryKey.includes("hot") ? "hot" : "";

  const candidates = [];
  if (variant) candidates.push(normalizeKey(`${itemName} ${variant}`));
  candidates.push(nameKey);

  for (const candidate of candidates) {
    const url = urlByKey.get(candidate);
    if (url) return url;
  }

  return bestContainsMatch(nameKey);
}

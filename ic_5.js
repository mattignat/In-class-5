// Coding Challenge 00

// ===== Starter Data =====
const products = [
  { id: 201, name: "Pro Mouse (wired)",   category: "gear",    price: 39.99 },
  { id: 202, name: "Team Jersey",         category: "apparel", price: 49.5  },
  { id: 203, name: "Energy Drink 6-pack", category: "snacks",  price: 12.0  },
  { id: 204, name: "Arena Day Pass",      category: "access",  price: 15.0  },
  { id: 205, name: "Switchable Keycaps",  category: "gear",    price: 19.0  }
];

const cart = [
  { productId: 202, qty: 1 },
  { productId: 203, qty: 2 },
  { productId: 204, qty: 1 },
  { productId: 205, qty: 1 }
];

// Try: "regular", "student", "member", or "vip"
const customerType = "member";


// ===== Tasks =====

// 1) getCategoryDiscount(category) -> decimal rate
function getCategoryDiscount(category) {
  switch (category) {
    case "gear":    return 0.10;
    case "apparel": return 0.15;
    case "snacks":  return 0.08;
    case "access":  return 0.05;
    default:        return 0;
  }
}

// 2) priceAfterCategoryDiscount(product) -> discounted unit price (number)
function priceAfterCategoryDiscount(product) {
  const rate = getCategoryDiscount(product?.category);
  const price = product?.price ?? 0;
  return price * (1 - rate);
}

// 3) findProductById(id) -> product or null
function findProductById(id) {
  return products.find(p => p.id === id) ?? null;
}

// 4) lineItemTotal(cartItem) -> qty × discountedUnitPrice; guards
function lineItemTotal(cartItem) {
  const product = findProductById(cartItem?.productId);
  const qty = cartItem?.qty ?? 0;
  if (!product || qty <= 0) return 0;
  const discountedUnit = priceAfterCategoryDiscount(product);
  return qty * discountedUnit;
}

// 5) orderSubtotal(cart) -> sum of lineItemTotal
function orderSubtotal(cart) {
  return cart.reduce((sum, item) => sum + lineItemTotal(item), 0);
}

// 6) customerAdjustmentRate(customerType)
function customerAdjustmentRate(customerType) {
  switch (customerType) {
    case "student": return 0.03;
    case "member":  return 0.05;
    case "vip":     return 0.10;
    default:        return 0;
  }
}

// 7) orderTotal(cart, customerType)
function orderTotal(cart, customerType) {
  const sub = orderSubtotal(cart);
  const adj = customerAdjustmentRate(customerType);
  const final = sub * (1 - adj);
  return final;
}

// 8) formatCurrency(amount)
function formatCurrency(amount) {
  return "$" + amount.toFixed(2);
}

// 9) printReceipt(cart, customerType)
// - For each item: log name, qty, discounted unit, line total
// - Then log Subtotal, Customer Adjustment (percent label), Final Total
// - Only formats/prints; all math via helpers
function printReceipt(cart, customerType) {
  console.log("=== Esports Arena — Match Night Receipt ===");
  console.log(`Customer Type: ${customerType}`);
  console.log("");

  // Header
  console.log("Items:");
  console.log("QTY  ITEM                           DISC. UNIT   LINE TOTAL");

  // Lines
  for (const item of cart) {
    const product = findProductById(item.productId);
    if (!product || item.qty <= 0) continue;

    const discountedUnit = priceAfterCategoryDiscount(product);
    const lineTotal = lineItemTotal(item);

    const name = product.name.padEnd(30, " ").slice(0, 30);
    const qtyStr = String(item.qty).padStart(3, " ");

    console.log(
      `${qtyStr}  ${name} ${formatCurrency(discountedUnit).padStart(10, " ")}  ${formatCurrency(lineTotal).padStart(10, " ")}`
    );
  }

  console.log("");

  const sub = orderSubtotal(cart);
  const adjRate = customerAdjustmentRate(customerType);
  const final = orderTotal(cart, customerType);

  console.log(`Subtotal:           ${formatCurrency(sub)}`);
  console.log(`Customer Adjustment: ${Math.round(adjRate * 100)}%`);
  console.log("".padEnd(44, "—"));
  console.log(`Final Total:        ${formatCurrency(final)}`);
}

// ===== Required Call =====
printReceipt(cart, customerType);

// Optional: expose helpers for quick console tests
window._arena = {
  products, cart,
  getCategoryDiscount,
  priceAfterCategoryDiscount,
  findProductById,
  lineItemTotal,
  orderSubtotal,
  customerAdjustmentRate,
  orderTotal,
  formatCurrency,
  printReceipt
};

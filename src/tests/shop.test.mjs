import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../../.test-build/data/products.js";
import { filterProducts, readFilters } from "../../.test-build/lib/filters.js";
const storage = new Map();
globalThis.window = {
  localStorage: {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  },
};
const { useCart, summary } =
  await import("../../.test-build/stores/cartStore.js");
const results = (query) =>
  filterProducts(products, readFilters(new URLSearchParams(query), products));
test("filters combine and include both price endpoints", () => {
  assert.equal(results("category=clothing,electronics").length, 13);
  assert.deepEqual(
    results("search=PHone&category=electronics&brand=nova&price=699-699").map(
      (p) => p.title,
    ),
    ["Smartphone"],
  );
  assert.equal(results("search=phone&brand=field").length, 0);
});
test("malformed filters fall back to all products", () => {
  for (const price of ["abc", "900-50", "-1-20", "0-9999"])
    assert.deepEqual(results("category=unknown&price=" + price), products);
});
test("cart enforces stock, updates totals and restores saved quantities", async () => {
  const { addItem, removeItem, clearCart, updateQuantity } = useCart.getState();
  const totals = () => summary(useCart.getState().items);
  const [shoe, headphones] = products;
  for (const n of [0, -1, 1.5, NaN, Infinity]) addItem(shoe, n);
  assert.equal(totals().count, 0);
  addItem(shoe);
  addItem(shoe, 2);
  addItem(headphones);
  assert.equal(totals().unique, 2);
  assert.equal(totals().subtotal, 496);
  updateQuantity(shoe.id, 999);
  assert.equal(totals().lines[0].quantity, shoe.stock);
  removeItem(headphones.id);
  const saved = new Map(storage);
  clearCart();
  assert.equal(totals().count, 0);
  saved.forEach((v, k) => storage.set(k, v));
  await useCart.persist.rehydrate();
  assert.equal(totals().subtotal, shoe.stock * shoe.price);
});

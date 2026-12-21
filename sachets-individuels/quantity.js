const selection = document.querySelector("[data-quantity]");
const quantity = selection.querySelector("#quantite");
const decrease = selection.querySelector("[data-decrease]");
const increase = selection.querySelector("[data-increase]");
const total = selection.querySelector("[data-total]");
const unitPriceInCents = 190;
const maxQuantity = Math.floor(Number.MAX_SAFE_INTEGER / unitPriceInCents);
const formatPrice = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
});

function readQuantity() {
  const value = Math.trunc(quantity.valueAsNumber);
  return Number.isNaN(value) ? 1 : Math.min(maxQuantity, Math.max(1, value));
}

function showTotal(count) {
  total.value = formatPrice.format(count * unitPriceInCents / 100);
  decrease.disabled = count === 1;
  increase.disabled = count === maxQuantity;
}

function setQuantity(count) {
  quantity.value = count;
  showTotal(count);
}

quantity.addEventListener("input", () => showTotal(readQuantity()));
quantity.addEventListener("change", () => setQuantity(readQuantity()));
decrease.addEventListener("click", () => setQuantity(Math.max(1, readQuantity() - 1)));
increase.addEventListener("click", () => setQuantity(Math.min(maxQuantity, readQuantity() + 1)));

quantity.max = maxQuantity;
showTotal(readQuantity());
selection.hidden = false;

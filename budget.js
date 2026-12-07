const budgetNeeds = [
  {id: "breakfast", label: "فطار", categories: ["honey", "spread"], products: [
    "breakfast", "clover", "citrus", "peanut", "sku-22", "sku-23", "sku-50",
    "sku-56", "sku-57", "sku-62", "sku-65", "sku-66", "dates", "sku-77"
  ]},
  {id: "kitchen", label: "مطبخ", categories: ["pantry", "flour", "spices", "sweeteners"], products: [
    "sku-23", "sku-74", "sku-50", "sku-52", "sku-54", "sku-56", "sku-57"
  ]},
  {id: "snacks", label: "وجبة خفيفة", categories: ["nuts"], products: [
    "dates", "sku-65", "sku-66", "peanut", "sku-22", "sku-77"
  ]},
  {id: "lunchbox", label: "علبة الغداء", categories: ["spread", "nuts", "flour"], products: [
    "dates", "sku-65", "sku-66", "peanut", "sku-22", "sku-21", "sku-77"
  ]},
  {id: "hosting", label: "ضيافة", categories: ["honey", "nuts", "spread"], products: [
    "breakfast", "clover", "citrus", "dates", "sku-65", "sku-66", "peanut", "sku-23"
  ]},
  {id: "variety", label: "تشكيلة متنوعة", categories: [], products: products.map(product => product.id)},
  {id: "occasions", label: "مناسبات", categories: ["honey", "nuts", "spread", "pantry"], products: [
    "breakfast", "clover", "citrus", "dates", "sku-65", "sku-66", "peanut", "sku-23", "sku-50", "sku-77"
  ]},
];

// Map the budget value to the order-type groups it can cover: whole groups
// join and drop with the slider, never single items.
function autoNeeds(value) {
  if (value < 300) return ["snacks"];
  if (value < 600) return ["breakfast"];
  if (value < 1000) return ["breakfast", "kitchen"];
  if (value < 1500) return ["breakfast", "kitchen", "snacks"];
  return ["breakfast", "kitchen", "snacks", "hosting", "occasions"];
}
function applyAutoNeeds(value) {
  const active = new Set(autoNeeds(value));
  for (const input of get("budget-needs").querySelectorAll("input")) input.checked = active.has(input.value);
}

const budgetInput = get("budget-amount");
const budgetSize = get("budget-size");
const budgetLines = get("budget-lines");
const budgetFeedback = get("budget-feedback");
const budgetAddChoice = get("budget-add-choice-select");
const budgetAddItem = get("budget-add-item");
const budgetAddCart = get("budget-add-cart");
const budgetReset = get("budget-reset");
const excludeProduct = get("budget-exclude-product");
const budgetRange = get("budget-range");
const budgetOut = get("budget-out");
const setBudgetAmount = value => { budgetInput.value = number.format(value); budgetOut.textContent = money(value); };
const excludedProducts = new Set();
const budgetPrice = ({option}) => Math.round(option[1] * 100);
const totalBudgetPrice = items => items.reduce((sum, item) => sum + budgetPrice(item), 0);
const budgetCeiling = () => Math.round(budgetLimit * (get("budget-flex").checked ? 1.1 : 1));
const choiceKey = ({product, option}) => skuFor(product, option);
const checkedValues = id => [...get(id).querySelectorAll("input:checked")].map(input => input.value);
let budgetLimit = null;
let budgetChoices = [];
let budgetItems = [];
let budgetEdited = false;
let budgetUncovered = [];

function parseBudget(raw) {
  const value = raw.trim().replace(/[٠-٩]/g, digit => String(digits.indexOf(digit)))
    .replace(/[۰-۹]/g, digit => String(digit.charCodeAt(0) - 1776))
    .replace(/٫/g, ".").replace(/٬/g, ",");
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(value)) return null;
  const amount = Math.round(Number(value.replace(/,/g, "")) * 100);
  return amount > 0 && Number.isSafeInteger(amount) ? amount : null;
}

function forNeed(product, need) {
  return need.products.includes(product.id) || categoryMembership(product).some(id => need.categories.includes(id)) ||
    (need.id === "breakfast" && Boolean(product.components));
}

function budgetEligible(product, excludedCategories) {
  const isExcluded = item => excludedProducts.has(item.id) || categoryMembership(item).some(id => excludedCategories.has(id));
  if (product.category === "natural-oils" || isExcluded(product)) return false;
  const components = product.id === "breakfast" ? [65, 21, 33, 80] : product.components ?? [];
  return components.every(sku => !isExcluded(variants.get("sku-" + sku).product));
}

function budgetMask(product, needs) {
  return needs.reduce((mask, need, index) => forNeed(product, need) ? mask | (1 << index) : mask, 0);
}

function chooseBudgetItems(candidates, needs, limit, sizePreference) {
  const groups = new Map();
  for (const item of candidates) {
    const options = groups.get(item.product.id) ?? [];
    options.push(item);
    groups.set(item.product.id, options);
  }
  const baselines = [...groups.values()].map(options => options.reduce((best, item) =>
    budgetPrice(item) < budgetPrice(best) ? item : best));
  const masks = new Map(baselines.map(item => [item.product.id, budgetMask(item.product, needs)]));
  const coverage = new Map([[0, {cost: 0, items: []}]]);
  // Reserve the cheapest combination that covers as many selected needs as possible.
  for (const item of baselines) {
    for (const [mask, state] of [...coverage]) {
      const next = mask | masks.get(item.product.id);
      const cost = state.cost + budgetPrice(item);
      if (next === mask || cost > limit || cost >= (coverage.get(next)?.cost ?? Infinity)) continue;
      coverage.set(next, {cost, items: [...state.items, item]});
    }
  }
  const countBits = mask => mask.toString(2).replace(/0/g, "").length;
  const [, seed] = [...coverage].sort(([a, x], [b, y]) => countBits(b) - countBits(a) || x.cost - y.cost)[0];
  const items = [...seed.items];
  let remaining = limit - seed.cost;

  const usedProducts = new Set(items.map(item => item.product.id));
  const usedCategories = new Set(items.map(item => item.product.category));
  while (items.length < 8) {
    const next = baselines
      .filter(item => !usedProducts.has(item.product.id) && budgetPrice(item) <= remaining)
      .sort((a, b) => Number(usedCategories.has(a.product.category)) - Number(usedCategories.has(b.product.category)) ||
        budgetPrice(a) - budgetPrice(b))[0];
    if (!next) break;
    items.push(next);
    usedProducts.add(next.product.id);
    usedCategories.add(next.product.category);
    remaining -= budgetPrice(next);
  }
  if (!sizePreference) return items;
  return items.map(item => {
    // Each product's comparable pack sizes are in a single unit or provide a gram weight.
    const size = ({option}) => option[2] ?? Number(searchTokens(option[0])[0]) *
      (option[0].includes("لتر") || option[0].includes("كجم") ? 1000 : 1);
    const direction = sizePreference === "large" ? -1 : 1;
    const replacement = groups.get(item.product.id)
      .filter(candidate => budgetPrice(candidate) <= remaining + budgetPrice(item))
      .sort((a, b) => direction * (size(a) - size(b)) || budgetPrice(a) - budgetPrice(b))[0];
    remaining += budgetPrice(item) - budgetPrice(replacement);
    return replacement;
  });
}

function fillBudget(items) {
  const filled = [...items];
  let guard = 80;
  while (guard-- > 0) {
    const remaining = budgetCeiling() - totalBudgetPrice(filled);
    if (remaining <= 0) break;
    let best = null;
    filled.forEach((item, index) => {
      const next = item.product.options[item.product.options.indexOf(item.option) + 1];
      if (!next) return;
      const delta = budgetPrice({option: next}) - budgetPrice(item);
      if (delta > 0 && delta <= remaining && (!best || delta < best.delta)) best = {index, next, delta};
    });
    if (best) {
      filled[best.index] = {product: filled[best.index].product, option: best.next};
      continue;
    }
    const dup = filled.filter(item => budgetPrice(item) <= remaining)
      .sort((a, b) => budgetPrice(a) - budgetPrice(b))[0];
    if (!dup) break;
    filled.push(dup);
  }
  return filled;
}

function renderExcludedProducts() {
  get("budget-excluded-products").innerHTML = [...excludedProducts].map(id => {
    const {name} = catalog.get(id);
    return `<li><button class="secondary" type="button" data-budget-restore="${id}" aria-label="إلغاء استبعاد ${name}">${name} ×</button></li>`;
  }).join("");
  for (const option of excludeProduct.options) option.disabled = excludedProducts.has(option.value);
  const count = excludedProducts.size + checkedValues("budget-excluded-categories").length;
  get("budget-excluded-count").textContent = count ? ` · ${number.format(count)}` : "";
}

function renderBudget() {
  const proposedTotal = totalBudgetPrice(budgetItems);
  const remaining = budgetCeiling() - proposedTotal;
  const unitCount = new Map();
  for (const item of budgetItems) unitCount.set(choiceKey(item), (unitCount.get(choiceKey(item)) ?? 0) + 1);
  const uniqueItems = budgetItems.filter((item, index) =>
    budgetItems.findIndex(candidate => choiceKey(candidate) === choiceKey(item)) === index);
  budgetLines.innerHTML = uniqueItems.map(item => {
    const {product, option} = item;
    const key = choiceKey(item);
    const units = unitCount.get(key);
    const eligibleSizes = product.options.filter(candidate => candidate === option ||
      Math.round(candidate[1] * 100) <= remaining + budgetPrice(item));
    const image = option[4] ?? product.image ?? (product.options.find(candidate => candidate[4]) || [])[4] ?? "";
    return `<li class="budget-item">
      ${photo(image, "budget-thumb")}
      <strong>${transactionName(product)}${units > 1 ? ` <span class="budget-qty">×${number.format(units)}</span>` : ""}</strong>
      <small>${option[0]}</small>
      <div class="budget-item-actions">
        <button class="secondary" type="button" data-budget-swap="${key}" aria-label="بدّل ${product.name}">تبديل</button>
        <button class="ghost" type="button" data-budget-remove="${key}" aria-label="احذف ${product.name}">حذف</button>
      </div>
    </li>`;
  }).join("");

  const used = new Set(budgetItems.map(item => item.product.id));
  const addable = budgetChoices.filter(item => !used.has(item.product.id) && budgetPrice(item) <= remaining);
  get("budget-add-choice").hidden = !addable.length;
  budgetAddChoice.replaceChildren(new Option("اختر منتجًا", ""));
  for (const item of addable) {
    budgetAddChoice.add(new Option(`${transactionName(item.product)} · ${item.option[0]} · ${money(item.option[1])}`, choiceKey(item)));
  }
  budgetAddItem.disabled = true;
  get("budget-totals").hidden = budgetLimit === null;
  const meterFill = get("budget-meter-fill");
  meterFill.style.width = budgetLimit === null ? "0" : Math.min(100, Math.round(proposedTotal / budgetCeiling() * 100)) + "%";
  meterFill.classList.toggle("over", budgetLimit !== null && proposedTotal > budgetLimit);
  get("budget-requested").textContent = money(budgetLimit / 100);
  get("budget-total").textContent = money(proposedTotal / 100);
  get("budget-remaining").textContent = proposedTotal > budgetLimit
    ? `زيادة تقريبية ${money((proposedTotal - budgetLimit) / 100)}`
    : money((budgetLimit - proposedTotal) / 100);
  get("budget-remaining-label").textContent = proposedTotal > budgetLimit ? "الفرق عن ميزانيتك" : "المتبقي من ميزانيتك";
  budgetAddCart.hidden = !budgetItems.length;
  budgetReset.hidden = !budgetEdited;

  if (budgetLimit === null) {
    budgetFeedback.textContent = budgetInput.value.trim()
      ? "اكتب ميزانية أكبر من صفر بالجنيه." : "اكتب الميزانية لتظهر التشكيلة هنا.";
  } else if (!checkedValues("budget-needs").length) {
    budgetFeedback.textContent = "اختر نوع الطلب لتظهر لك التشكيلة المناسبة.";
  } else if (!budgetItems.length && !addable.length) {
    const minimum = Math.min(...budgetChoices.map(budgetPrice));
    budgetFeedback.textContent = Number.isFinite(minimum)
      ? `أقل عبوة تناسب اختياراتك سعرها ${money(minimum / 100)}`
      : "لا توجد منتجات مطابقة. جرّب تغيير الاحتياجات أو الاستبعادات.";
  } else if (budgetUncovered.length) {
    budgetFeedback.textContent = `الاحتياجات التي ما زالت دون اقتراح: ${budgetUncovered.map(need => need.label).join("، ")}.`;
  } else {
    budgetFeedback.textContent = proposedTotal > budgetLimit
      ? `اقتراح قريب من ميزانيتك: زدناها بنحو ${money((proposedTotal - budgetLimit) / 100)} يمكنك تعديل التشكيلة أو حذف أي منتج.`
      : (budgetItems.length ? "" : "اختر عبوات أخرى تناسب الميزانية.");
  }
  budgetFeedback.hidden = !budgetFeedback.textContent;
}

function checkBudgetCoverage() {
  const selected = checkedValues("budget-needs");
  budgetUncovered = budgetNeeds.filter(need => selected.includes(need.id) &&
    !budgetItems.some(item => forNeed(item.product, need)));
}

function refreshBudget() {
  budgetLimit = parseBudget(budgetInput.value);
  budgetInput.setAttribute("aria-invalid", String(budgetLimit === null && Boolean(budgetInput.value.trim())));
  const selected = checkedValues("budget-needs");
  const needs = budgetNeeds.filter(need => selected.includes(need.id));
  const excludedCategories = new Set(checkedValues("budget-excluded-categories"));
  const hasPhoto = product => Boolean(product.image) || product.options.some(option => option[4]);
  budgetChoices = budgetLimit === null || !needs.length ? [] : [...variants.values()]
    .filter(({product}) => hasPhoto(product) && needs.some(need => forNeed(product, need)) && budgetEligible(product, excludedCategories));
  const mode=get("budget-mode").value;
  const selectedSize=mode==="economy"?"small":mode==="value"?"large":budgetSize.value;
  const chosen=budgetLimit === null || !needs.length ? [] : chooseBudgetItems(budgetChoices, needs, budgetCeiling(), selectedSize);
  budgetItems = mode==="economy" ? chosen : fillBudget(chosen);
  budgetEdited = false;
  checkBudgetCoverage();
  renderExcludedProducts();
  renderBudget();
}

function editBudget(nextItems) {
  if (totalBudgetPrice(nextItems) > budgetCeiling()) return;
  budgetItems = nextItems;
  budgetEdited = true;
  checkBudgetCoverage();
  renderBudget();
}

function renderBudgetCheckboxes(id, choices, star) {
  get(id).innerHTML = choices.map(([value, label]) => star
    ? `<label class="star-badge"><input type="checkbox" value="${value}"><span class="star-art" aria-hidden="true"></span><span class="star-text">${label}</span></label>`
    : `<label><input type="checkbox" value="${value}"> ${label}</label>`).join("");
  get(id).addEventListener("change", refreshBudget);
}

const starNeedIds = ["breakfast", "snacks", "kitchen", "hosting", "occasions", "variety"];
renderBudgetCheckboxes("budget-needs", starNeedIds.map(id => { const need = budgetNeeds.find(entry => entry.id === id); return [need.id, need.label]; }), true);
renderBudgetCheckboxes("budget-excluded-categories", categories);
excludeProduct.add(new Option("اختر منتجًا للاستبعاد", ""));
for (const product of products) excludeProduct.add(new Option(transactionName(product), product.id));

budgetInput.addEventListener("input", () => {
  const parsed = parseBudget(budgetInput.value);
  if (parsed !== null) {
    const value = Math.round(parsed / 100);
    if (value >= Number(budgetRange.min) && value <= Number(budgetRange.max)) budgetRange.value = value;
    budgetOut.textContent = money(value);
    applyAutoNeeds(value);
  }
  refreshBudget();
});
budgetRange.addEventListener("input", () => {
  const value = Number(budgetRange.value);
  setBudgetAmount(value);
  applyAutoNeeds(value);
  refreshBudget();
});
budgetSize.addEventListener("change", refreshBudget);
get("budget-flex").addEventListener("change", refreshBudget);
get("budget-mode").addEventListener("change", refreshBudget);
budgetReset.addEventListener("click", () => {
  refreshBudget();
  (budgetAddCart.hidden ? budgetInput : budgetAddCart).focus();
});
excludeProduct.addEventListener("change", () => {
  if (!excludeProduct.value) return;
  excludedProducts.add(excludeProduct.value);
  excludeProduct.value = "";
  refreshBudget();
});
get("budget-excluded-products").addEventListener("click", event => {
  const id = event.target.closest("[data-budget-restore]")?.dataset.budgetRestore;
  if (!id) return;
  excludedProducts.delete(id);
  refreshBudget();
  excludeProduct.focus();
});
budgetLines.addEventListener("click", event => {
  const swapKey = event.target.closest("[data-budget-swap]")?.dataset.budgetSwap;
  if (swapKey) {
    const current = budgetItems.find(item => choiceKey(item) === swapKey);
    if (!current) return;
    const used = new Set(budgetItems.map(item => choiceKey(item)));
    const usedProducts = new Set(budgetItems.map(item => item.product.id));
    const room = budgetCeiling() - totalBudgetPrice(budgetItems) + budgetPrice(current);
    const start = Math.max(0, budgetChoices.findIndex(item => choiceKey(item) === swapKey));
    let next = null;
    for (let step = 1; step <= budgetChoices.length; step++) {
      const candidate = budgetChoices[(start + step) % budgetChoices.length];
      if (used.has(choiceKey(candidate)) || usedProducts.has(candidate.product.id)) continue;
      if (budgetPrice(candidate) > room) continue;
      next = candidate;
      break;
    }
    if (!next) {
      budgetFeedback.hidden = false;
      budgetFeedback.textContent = "مفيش بديل تاني يناسب الميزانية. حرّك الشريط شوية أو احذف منتج.";
      return;
    }
    editBudget(budgetItems.map(item => item === current ? next : item));
    budgetLines.querySelector(`[data-budget-swap="${choiceKey(next)}"]`)?.focus();
    return;
  }
  const key = event.target.closest("[data-budget-remove]")?.dataset.budgetRemove;
  if (!key) return;
  editBudget(budgetItems.filter(item => choiceKey(item) !== key));
  (budgetLines.querySelector("button") ?? budgetReset).focus();
});
budgetLines.addEventListener("change", event => {
  const {budgetSize: key} = event.target.dataset;
  const replacement = variants.get(event.target.value);
  if (!key || !replacement || replacement.product !== variants.get(key)?.product) return;
  editBudget(budgetItems.map(item => choiceKey(item) === key ? replacement : item));
  budgetLines.querySelector(`[data-budget-size="${choiceKey(replacement)}"]`)?.focus();
});
budgetAddChoice.addEventListener("change", () => { budgetAddItem.disabled = !budgetAddChoice.value; });
budgetAddItem.addEventListener("click", () => {
  const item = budgetChoices.find(candidate => choiceKey(candidate) === budgetAddChoice.value);
  if (!item || budgetItems.some(candidate => candidate.product === item.product)) return;
  editBudget([...budgetItems, item]);
  (get("budget-add-choice").hidden ? budgetAddCart : budgetAddChoice).focus();
});
budgetAddCart.addEventListener("click", () => {
  if (!budgetItems.length || totalBudgetPrice(budgetItems) > budgetCeiling()) return;
  if (addCartSelection(budgetItems.map(choiceKey))) {
    openCart();
  } else {
    budgetFeedback.hidden = false;
    budgetFeedback.textContent = "إحدى العبوات بلغت الحد الأقصى في السلة. عدّل الكمية قبل إضافة التشكيلة.";
  }
});

setBudgetAmount(Number(budgetRange.value));
applyAutoNeeds(Number(budgetRange.value));
refreshBudget();

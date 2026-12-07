const zones = {
  cairo:["القاهرة والجيزة",74,"١–٢ يوم"],
  shorouk:["الشروق",81,"تُؤكد المدة بحسب العنوان"],
  suburbs:["باقي ضواحي القاهرة والجيزة",81,"تُؤكد المدة بحسب العنوان"],
  alex:["الإسكندرية",92,"تُؤكد المدة بحسب العنوان"],
  canal:["مدن القناة",99,"٢–٣ أيام"],
  delta:["الدلتا",106,"٢–٣ أيام"],
  upper:["شمال الصعيد",123,"٣–٥ أيام"],
  south:["قنا والأقصر وأسوان",147,"٣–٥ أيام"],
  borders:["المحافظات الحدودية",164,"٥–٧ أيام"],
  sinai:["جنوب سيناء",196,"تُؤكد المدة بحسب العنوان"]
};

const FREE_SHIPPING_MIN = null; // ج.م. : حد الشحن المجاني. مش متسجل في أي مكان، فالشريط مخفي لحد ما يتحدد.
const get = id => document.getElementById(id);
const number = new Intl.NumberFormat("ar-EG");
const money = value => number.format(value) + " ج.م.";
const catalog = new Map(products.map(product => [product.id, product]));
const variants = new Map();
const skuFor = (product, option) => option[3] === null ? product.id : "sku-" + option[3];
for (const product of products) {
  for (const option of product.options) variants.set(skuFor(product, option), {product, option});
}
const categoryLabel = new Map(categories.map(([id, title]) => [id, title]));
const catalogSize = [...variants.values()].filter(({option}) => option[3] !== null).length;
// Analytics-ready data layer: no external tracker or personal data.
function trackShop(event, details={}) { window.dataLayer = window.dataLayer || []; window.dataLayer.push({event,...details}); }
const itemEvent = key => {const v=variants.get(key);return v?{item_id:v.product.masterSkus?.[v.option[3]]??key,item_name:v.product.name,price:v.option[1]}:null;};
const masterSkuFor = (product, option) => product.masterSkus?.[option[3]] ?? "";
const englishName = product => product.nameEn ? `<small class="product-name-en" lang="en" dir="ltr">${product.nameEn}</small>` : "";
const packName = product => product.packaging ? `<small class="v25-pack">${product.packaging}</small>` : "";
const transactionName = product => product.name+(product.packaging?" ("+product.packaging+")":"");
const brandBadge = product => product.brandName&&!product.name.startsWith(product.brandName)&&product.name!==product.brandName ? `<small class="v25-brand">${product.brandName}</small>`:"";
const commercialTagline = product => product.tagline ? `<p class="v25-tagline">${product.tagline}</p>`:"";
const visualTitle = (product,tag="h3",link="") => {
  const branded=product.brandName&&product.name.startsWith(product.brandName+" – ");
  const label=branded?`<span class="v25-brand-title">${product.brandName}</span><span class="v25-descriptor">${product.name.slice(product.brandName.length+3)}</span>`:product.name;
  return `${brandBadge(product)}<${tag}${tag==="h2"?' id="product-title"':""}>${link?`<a data-product="${product.id}" href="${link}">${label}</a>`:label}</${tag}>${englishName(product)}${packName(product)}`;
};
const photo = (name, className = "") => name
  ? `<img class="${className}" src="assets/${name}.webp" alt="" loading="lazy">`
  : `<div class="photo-pending ${className}"><span>الصورة قريبًا</span></div>`;
const whatsapp = "https://wa.me/201556099092";
const whatsappLink = message => whatsapp + "?text=" + encodeURIComponent(message);
const productHash = id => "#product=" + encodeURIComponent(id);
const digits = "٠١٢٣٤٥٦٧٨٩";
const searchTokens = value => value.toLowerCase()
  .replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
  .replace(/[\u064B-\u065F\u0670ـ]/g, "")
  .replace(/[٠-٩]/g, digit => String(digits.indexOf(digit)))
  .replace(/[۰-۹]/g, digit => String(digit.charCodeAt(0) - 1776))
  .match(/[\p{L}]+|[0-9]+/gu)?.map(token => token.replace(/^ال(?=.{3,})/u, "")) ?? [];
const storageKey = "bayt-elhana-cart-v2";
const oldStorageKey = "bayt-elhana-preview-cart-v1";
const previousVariants = {
  "breakfast:0":"breakfast", "citrus:0":"sku-33", "citrus:1":"sku-32",
  "clover:0":"sku-31", "clover:1":"sku-30", "peanut:0":"sku-21",
  "nuts:0":"sku-49", "nuts:1":"sku-48", "almonds:0":"sku-43", "almonds:1":"sku-42"
};
let cart = {};
let reviewedOldCart = false;
try {
  const saved = localStorage.getItem(storageKey);
  const previous = JSON.parse(saved ?? localStorage.getItem(oldStorageKey) ?? "{}");
  if (previous && typeof previous === "object" && !Array.isArray(previous)) {
    for (const [key, count] of Object.entries(previous)) {
      const next = saved === null ? previousVariants[key] : key;
      if (!Number.isSafeInteger(count) || count < 1 || count > 99) continue;
      if (variants.has(next)) cart[next] = count;
      else if (saved === null) reviewedOldCart = true;
    }
    if (saved === null) localStorage.setItem(storageKey, JSON.stringify(cart));
  }
} catch {}
let activeCategory = "all";
let activeNeed = ""; const needProducts = new Set(["breakfast","clover","citrus","peanut","sku-22","sku-23","sku-50","sku-56","sku-57","sku-62","sku-65","sku-66","dates","sku-77","sku-80"]);
let toastTimeout;

const matches = (terms, source) => terms.every(term => source.some(token =>
  /^\d+$/.test(term) ? token === term : token.includes(term)));
const termAliases = {
  clover:"عسل برسيم",
  dates:"تمر القصيم رطب ملكي",
  "sku-23":"طحينة طحينه",
  "sku-60":"سيليوم اسبغول"
};
function matchingOptions(product, terms) {
  const name = searchTokens([product.name, product.nameEn, product.brandName, product.packaging, product.searchAliases, ...categoryMembership(product).map(id => categoryLabel.get(id)), ...categoryMembership(product).map(id => categories.find(c => c[0] === id)?.[3]), termAliases[product.id], product.components ? "عروض العسل " + product.description : ""].filter(Boolean).join(" "));
  return product.options.filter(([size, , , sku]) =>
    matches(terms, [...name, ...searchTokens(size + (sku === null ? "" : " SKU " + sku + " " + (product.masterSkus?.[sku] ?? "")))]));
}
const optionHash = (product, option) => option[3] === null ? productHash(product.id) : "#sku=" + option[3];
const offerOriginal = offer => offer.components.reduce((sum, sku) => sum + variants.get("sku-" + sku).option[1], 0);

function renderFeatured() {
  const featured = ["sku-33", "sku-21", "sku-65", "sku-23", "sku-3", "sku-51"];
  get("featured-products").innerHTML = featured.map(key => {
    const {product, option} = variants.get(key);
    const [size, price, , , variantPhoto] = option;
    const image = variantPhoto ?? product.image ?? product.options.find(o=>o[4])?.[4];
    return `<article class="rail-card">
      <a class="rail-link" data-product="${product.id}" href="${optionHash(product, option)}">
        ${photo(image, "rail-photo")}
        ${visualTitle(product)}${commercialTagline(product)}
      </a>
      <p class="rail-size">${size}</p>
      <div class="rail-foot"><strong>${money(price)}</strong><button type="button" class="rail-add" data-add-card="${key}" aria-label="أضف ${product.name} إلى السلة">أضف للسلة</button></div>
    </article>`;
  }).join("");
}

const featuredOffers = ["honey-offer-duo", "honey-offer-kings"];
function renderHoneyOffers() {
  get("offer-grid").innerHTML = honeyOffers.filter(offer => featuredOffers.includes(offer.id)).map(offer => {
    const price = offer.options[0][1];
    const original = offerOriginal(offer);
    const href = productHash(offer.id);
    return `
    <article class="product-card offer-card">
      <a class="offer-photo" data-product="${offer.id}" href="${href}" aria-label="تفاصيل ${offer.name}">${photo(offer.image)}<span class="offer-badge">وفّر ${money(original - price)}</span></a>
      <div class="offer-copy">
        ${visualTitle(offer,"h3",href)}${commercialTagline(offer)}
        <div class="offer-price"><strong>${money(price)}</strong><del aria-label="السعر قبل العرض">${money(original)}</del></div>
        <a class="primary offer-cta" data-product="${offer.id}" href="${href}">التفاصيل</a>
      </div>
    </article>`;
  }).join("");
}

function renderCatalog() {
  const terms = searchTokens(get("search").value);
  const minRaw = get("price-min").value.trim();
  const maxRaw = get("price-max").value.trim();
  const minPrice = minRaw === "" ? null : Number(minRaw);
  const maxPrice = maxRaw === "" ? null : Number(maxRaw);
  const visible = products
    .filter(product => (!activeNeed || needProducts.has(product.id)) && (activeCategory === "all" || categoryMembership(product).includes(activeCategory)))
    .map(product => ({product, options: matchingOptions(product, terms).filter(([, price]) =>
      (minPrice === null || price >= minPrice) && (maxPrice === null || price <= maxPrice))}))
    .filter(({options}) => options.length);
  const sort = get("catalog-sort").value;
  if (!sort && websiteCategoryOrder[activeCategory]) { const rank = websiteCategoryOrder[activeCategory]; visible.sort((a,b) => rank.indexOf(a.product.id) - rank.indexOf(b.product.id)); }
  if (sort) {
    const direction = sort === "price-low" ? 1 : -1;
    visible.sort((a,b) => direction * (Math.min(...a.options.map(option => option[1])) -
      Math.min(...b.options.map(option => option[1]))));
  }
  get("products").innerHTML = visible.map(({product, options}) => {
    const selected = options.reduce((best,o)=>o[1]<best[1]?o:best);
    const key = skuFor(product, selected);
    const href = optionHash(product, selected);
    const image = selected[4] ?? product.image;
    return `
    <article class="product-card v23-card${product.components ? " catalog-offer" : ""}" data-card-product="${product.id}">
      <a class="product-photo" data-product="${product.id}" href="${href}" aria-label="تفاصيل ${product.name}">${photo(image)}${badgeFor(product) ? `<span class="card-badge">${badgeFor(product)}</span>` : ""}</a>
      <div class="product-copy">${visualTitle(product,"h3",href)}${commercialTagline(product)}
      ${options.length>1?`<label class="v23-size-label">الحجم<select class="v23-card-size" aria-label="حجم ${product.name}">${options.map(o=>`<option value="${skuFor(product,o)}"${o===selected?" selected":""}>${o[0]} · ${money(o[1])}</option>`).join("")}</select></label>`:`<p class="v23-size-single">${selected[0]}</p>`}
      <div class="v23-card-price"><strong data-card-price>${money(selected[1])}</strong><small data-card-unit>${unitPrice(selected[0],selected[1])}</small><small class="v23-saving" data-card-save>${sizeSaving(product,selected)}</small></div>
      <div class="v23-card-controls"><button type="button" class="card-add primary" data-add-card="${key}" aria-label="أضف ${product.name} إلى السلة">أضف للسلة</button><a class="v23-detail-link" data-product="${product.id}" href="${href}">التفاصيل</a></div><small class="v23-card-in-cart" data-card-quantity>${cart[key]?`في السلة: ${number.format(cart[key])}`:""}</small></div>
    </article>`;
  }).join("");
  get("v23-shop-context").textContent = activeNeed ? "فطار الهنا" : (categoryLabel.get(activeCategory) ?? "كل المنتجات");
  const visibleSkuCount = visible.reduce((count, {options}) => count + options.filter(option => option[3] !== null).length, 0);
  get("catalog-count").textContent = activeCategory === "all" && !activeNeed && !terms.length
    ? `${number.format(catalogSize)} عبوة في ${number.format(categories.filter(c => c[0] !== "bundles").length)} أقسام، بالإضافة إلى الباقات`
    : `${number.format(visible.length)} نتيجة${visibleSkuCount ? " · " + number.format(visibleSkuCount) + " عبوة" : ""}`;
  get("no-results").hidden = !!visible.length;
}

function sizeSaving(product,option) {
  const amount = o => {const m=toLatin(o[0]).match(/([\d.]+)\s*(كجم|جم|لتر|مل)/);return m?{n:Number(m[1])*(m[2]==="كجم"||m[2]==="لتر"?1000:1),u:m[2]==="مل"||m[2]==="لتر"?"ml":"g"}:null;};
  const big=amount(option); if(!big)return "";
  for(const small of product.options){const a=amount(small);if(!a||a.u!==big.u||a.n>=big.n)continue;const ratio=big.n/a.n;const save=small[1]*ratio-option[1];if(Number.isInteger(ratio)&&save>0)return "وفّر "+money(save)+" مقارنة بـ "+number.format(ratio)+" من العبوة الأصغر";}
  return "";
}
function refreshCardQuantities(){document.querySelectorAll("[data-card-product]").forEach(card=>{const key=card.querySelector("[data-add-card]")?.dataset.addCard;const el=card.querySelector("[data-card-quantity]");if(el)el.textContent=cart[key]?"في السلة: "+number.format(cart[key]):"";});}
document.addEventListener("change", event => {
  const select=event.target.closest(".v23-card-size"); if(!select)return;const v=variants.get(select.value);if(!v)return;
  const card=select.closest("[data-card-product]"),p=v.product,o=v.option;
  card.querySelector("[data-add-card]").dataset.addCard=select.value;
  card.querySelector("[data-card-price]").textContent=money(o[1]);
  card.querySelector("[data-card-unit]").textContent=unitPrice(o[0],o[1]);
  card.querySelector("[data-card-save]").textContent=sizeSaving(p,o);
  card.querySelectorAll("a[data-product]").forEach(a=>a.href=optionHash(p,o));
  card.querySelector(".product-photo").innerHTML=photo(o[4]??p.image)+(badgeFor(p)?`<span class="card-badge">${badgeFor(p)}</span>`:"");
  refreshCardQuantities();
});
function setView(view) {
  document.body.dataset.view = view;
}
const homeAnchors = new Set(["#", "#top", "#featured", "#honey-offers", "#categories", "#budget", "#help", "#steps", "#locations", "#v23-community", "#recipes-banner"]);
document.addEventListener("click", event => {
  const a = event.target.closest('a[href^="#"]');
  if (!a || a.hasAttribute("data-product")) return;
  const hash = a.getAttribute("href");
  if (hash === "#shop") {
    event.preventDefault();
    if (a.hasAttribute("data-shop-all")) selectCategory("all",false);
    setView("shop");
    get("shop").scrollIntoView({behavior: "smooth"});
  } else if (homeAnchors.has(hash)) {
    setView("home");
  }
});

function selectCategory(id, scroll) {
  if (scroll) setView("shop");
  activeNeed = "";
  activeCategory = id;
  get("catalog-category").value = id;
  if (scroll) {
    get("search").value = "";
  }
  get("filters").querySelectorAll("button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === id));
  });
  renderCatalog();
  if (scroll) {
    get("shop").scrollIntoView();
    get("filters").querySelector('[aria-pressed="true"]')?.focus({preventScroll: true});
  }
}

const toLatin = value => String(value).replace(/[٠-٩]/g, d => digits.indexOf(d));
function unitPrice(label, price) {
  const text = toLatin(label);
  const m = text.match(/([\d.]+)\s*(كجم|جم|لتر|مل)/);
  if (!m) return "";
  let amount = parseFloat(m[1]);
  const unit = m[2];
  if (!amount) return "";
  let base = unit === "كجم" || unit === "لتر" ? amount * 1000 : amount;
  const per = unit === "مل" || unit === "لتر" ? "مل" : "جم";
  if (base < 50) return "";
  return `نحو ${number.format(Math.round(price / base * 100))} ج.م. لكل ١٠٠ ${per}`;
}
function badgeFor(product) {
  if (product.badge) return product.badge;
  if (product.components) return "عرض";
  return "";
}
function starRow(value) {
  const full = Math.round(value);
  return `<span class="stars" aria-hidden="true">${"★".repeat(full)}${"☆".repeat(5 - full)}</span>`;
}
function reviewsBlock(product) {
  const reviews = product.reviews ?? [];
  const ask = whatsappLink("جرّبت " + product.name + " وأود إرسال رأيي:");
  if (!reviews.length) {
    return "";
  }
  const avg = reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length;
  return `<section class="pp-reviews"><h3>التقييمات</h3>
    <div class="pp-avg"><strong>${number.format(Math.round(avg * 10) / 10)}</strong>${starRow(avg)}<span>من ${number.format(reviews.length)} تقييم</span></div>
    <ul>${reviews.map(r => `<li>${starRow(r.stars)}<b>${r.name}</b><p>${r.text}</p></li>`).join("")}</ul>
    <a class="pp-link" href="${ask}" target="_blank" rel="noopener">أرسل رأيك عبر واتساب</a></section>`;
}
const shippingTimes = ["cairo", "canal", "delta", "upper", "south"].map(id => zones[id]);
let displayedProduct;
let returnHash = "";
const variantsByMaster=new Map([...variants.entries()].filter(([k,v])=>masterSkuFor(v.product,v.option)).map(([k,v])=>[masterSkuFor(v.product,v.option),{key:k,...v}]));
function permittedCrossSell(master,context=""){
 if(crossSellContexts[master]){const condition=context==="food"?"verified_food_grade":context==="care"?"verified_external_use":"";return condition&&crossSellVerifiedConditions[condition]===true?(crossSellContexts[master][context]??[]):[];}
 if(crossSellConditions[master]&&crossSellVerifiedConditions[crossSellConditions[master]]!==true)return [];
 return (crossSellMaster[master]??[]).filter(t=>!(crossSellBlockedTargets[master]??[]).includes(t)||crossSellVerifiedConditions.verified_food_grade===true);
}
function relatedVariants(key,context=""){const v=variants.get(key);if(!v)return [];return permittedCrossSell(masterSkuFor(v.product,v.option),context).map(code=>variantsByMaster.get(code)).filter(x=>x&&x.key!==key&&x.product.id!==v.product.id&&!cart[x.key]&&x.product.is_active!==false&&x.product.available!==false&&x.product.inStock!==false&&x.option.available!==false&&x.option.inStock!==false&&x.product.stock_quantity!==0).slice(0,3);}
let activeCrossSellKey=null,activeCrossSellContext="";
function renderCrossSell(key,context=""){
 const v=variants.get(key),related=relatedVariants(key,context);if(!v||!related.length)return "";
 const p=v.product;
 const caption=p.id==="sku-5"||p.id==="olive"?"اختيارات تكمل تتبيلاتك وسلطاتك وسفرتك.":["honey","spread","flour","seeds"].includes(p.category)?"اختيارات تكمل وصفاتك وفطارك.":p.category==="nuts"?"كمّل سناكس وضيافة أهل البيت.":"منتجات مختارة لتكمل استخداماتك اليومية.";
 trackShop("cross_sell_impression",{source_sku:masterSkuFor(p,v.option),items:related.map(r=>itemEvent(r.key))});
 return `<section class="pp-related v24-cross-sell"><div class="v24-cross-head"><div><h3>كمّل اختياراتك</h3><small lang="en">Perfect Together</small></div><span>اختيارات بيت الهنا</span></div><p>${caption}</p><div class="v24-related-grid">${related.map(r=>`<article class="v24-related-card"><a data-product="${r.product.id}" href="${optionHash(r.product,r.option)}">${photo(r.option[4]??r.product.image)}<b>${r.product.name}</b>${englishName(r.product)}${packName(r.product)}</a><small>${r.option[0]}</small><strong>${money(r.option[1])}</strong><label class="v24-check"><input type="checkbox" data-cross-pick="${r.key}"> اختار المنتج</label><button type="button" class="secondary v24-cross-add" data-cross-single="${r.key}">+ أضف للسلة</button></article>`).join("")}</div><div class="v24-cross-total"><span>إجمالي الإضافات المختارة</span><strong data-cross-total>${money(0)}</strong></div><button type="button" class="primary v24-cross-group" data-cross-group disabled>أضف الأساسي والإضافات المختارة</button><small class="v24-cross-note">اختيارات مقترحة حسب الاستخدام، دون خصم تلقائي أو إضافة غير مطلوبة.</small></section>`;
}
function updateCrossSellTotal(host){if(!host)return;const keys=[...host.querySelectorAll("[data-cross-pick]:checked")].map(x=>x.dataset.crossPick),total=host.querySelector("[data-cross-total]"),btn=host.querySelector("[data-cross-group]");if(total)total.textContent=money(keys.reduce((n,k)=>n+(variants.get(k)?.option[1]??0),0));if(btn){btn.disabled=!keys.length;btn.textContent=cart[activeCrossSellKey]?"أضف الإضافات المختارة":"أضف الأساسي والإضافات المختارة";}}
function refreshCrossSell(){const host=get("v24-cross-host");if(!host||!activeCrossSellKey)return;const checked=new Set([...host.querySelectorAll("[data-cross-pick]:checked")].map(x=>x.dataset.crossPick));host.innerHTML=renderCrossSell(activeCrossSellKey,activeCrossSellContext);for(const input of host.querySelectorAll("[data-cross-pick]"))input.checked=checked.has(input.dataset.crossPick);updateCrossSellTotal(host);}
document.addEventListener("change",e=>{if(e.target.matches("[data-cross-pick]"))updateCrossSellTotal(get("v24-cross-host"));});
document.addEventListener("click",e=>{const single=e.target.closest("[data-cross-single]"),group=e.target.closest("[data-cross-group]");if(!single&&!group)return;const allowed=new Set(relatedVariants(activeCrossSellKey,activeCrossSellContext).map(r=>r.key));const picks=single?[single.dataset.crossSingle]:[...get("v24-cross-host").querySelectorAll("[data-cross-pick]:checked")].map(x=>x.dataset.crossPick);if(!picks.length||picks.some(k=>!allowed.has(k)))return;const source=variants.get(activeCrossSellKey),keys=group&&!cart[activeCrossSellKey]?[activeCrossSellKey,...picks]:picks;if(addCartSelection(keys)){trackShop("cross_sell_add",{source_sku:masterSkuFor(source.product,source.option),items:picks.map(itemEvent)});toast("تمت إضافة اختياراتك للسلة");}});
function showProduct(product, selectedOption) {
  displayedProduct = product.id;
  trackShop("view_item",{items:[itemEvent(skuFor(product,selectedOption??product.options[0]))]});
  get("wa-float-product").href = whatsappLink("أود السؤال عن " + product.name);
  const badge = badgeFor(product);
  get("product-details").innerHTML = `
    <div class="pp">
    <div class="pp-media"><div id="variant-photo"></div>${badge ? `<span class="pp-badge">${badge}</span>` : ""}</div>
    <div class="pp-main">
    ${visualTitle(product,"h2")}${commercialTagline(product)}
    ${product.reviews?.length ? `<div class="pp-rating">${starRow(product.reviews.reduce((x, r) => x + r.stars, 0) / product.reviews.length)}<a href="#pp-reviews-anchor" class="pp-rating-link">${number.format(product.reviews.length)} تقييم</a></div>` : ""}
    <div class="pp-price"><strong id="variant-price"></strong><s id="variant-old" hidden></s><span class="pp-save" id="variant-save" hidden></span></div>
    <div class="pp-unit" id="variant-unit"></div><p class="v23-saving" id="variant-size-save"></p>
    ${product.content ? `<p class="product-intro">${product.content.intro}</p>` : (product.description ? `<p>${product.description}</p>` : "")}
    <div class="pp-sizes-label" id="sizes-label">${product.options.length > 1 ? "اختر حجم العبوة" : "العبوة"}</div>
    <div class="pp-sizes" role="radiogroup" aria-labelledby="sizes-label">${product.options.map(option => `<button type="button" class="pp-size" role="radio" aria-checked="false" data-sku="${skuFor(product, option)}"><span>${option[0]}</span><b>${money(option[1])}</b></button>`).join("")}</div>
    <div class="detail-actions"><button type="button" class="primary" id="add-product">أضف إلى السلة</button>
      <a class="pp-wa" href="${whatsappLink("أود السؤال عن " + product.name)}" target="_blank" rel="noopener">اسأل عبر واتساب</a></div><a class="v23-share-link" href="${productPageRoutes[product.id]}">صفحة المنتج ورابط المشاركة</a>
    <ul class="pp-trust">
      <li><b>الشحن</b><span>تعريفة بحسب المنطقة، ويؤكد الفريق المدة والتكلفة عبر واتساب قبل التأكيد.</span></li>
      <li><b>الضمان</b><span>إذا وصل المنتج تالفًا أو مختلفًا عن الطلب، أرسل بيانات الطلب وصورة المنتج عبر واتساب ليراجع الفريق الحالة ويُبلغك بالخطوة المناسبة.</span></li>
    </ul>
    </div>
    <div class="pp-lower">
    <div id="v24-cross-host"></div>
    <section class="pp-specs"><h3>المواصفات</h3>
    <dl class="product-facts">
      <div><dt>العبوة</dt><dd id="spec-size"></dd></div><div id="spec-code-row"><dt>كود المنتج</dt><dd id="spec-code" dir="ltr"></dd></div>
      ${product.allergen ? `<div><dt>الحساسية</dt><dd>${product.allergen}</dd></div>` : ""}
      <div><dt>المكونات والتخزين والصلاحية</dt><dd>تُراجع البيانات المدونة على العبوة؛ اسأل فريقنا عن أي تفاصيل غير ظاهرة قبل الشراء.</dd></div>
    </dl></section>
    <section class="pp-ship"><h3>مدة الشحن حسب المنطقة</h3>
      <table><tbody>${shippingTimes.map(([label, cost, time]) => `<tr><th>${label}</th><td>${time}</td><td>${money(cost)}</td></tr>`).join("")}</tbody></table>
      <p class="pp-note">للشحنات حتى ٢ كجم. باقي المناطق في سلة الشراء.</p></section>
    ${product.content ? `<div class="product-editorial">
      <section><h3>مميزات المنتج</h3><ul>${product.content.highlights.map(text => `<li>${text}</li>`).join("")}</ul></section>
      <section><h3>أفكار للاستخدام</h3><ul>${product.content.uses.map(text => `<li>${text}</li>`).join("")}</ul></section>
      ${product.content.note ? `<details class="product-use-details"><summary>تفاصيل الاستخدام</summary><p>${product.content.note}</p></details>` : ""}
      ${product.content.sources.length ? `<details class="content-sources"><summary>اعرف أكثر عن المكوّن</summary><p>معلومات عامة عن المكوّن؛ مواصفات العبوة هي المرجع لتركيبة المنتج وطريقة استخدامه.</p><ul>${product.content.sources.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${label} ↗</a></li>`).join("")}</ul></details>` : ""}
    </div>` : ""}
    <span id="pp-reviews-anchor"></span>${reviewsBlock(product)}<section class="pp-related"><h3>شارك تجربتك</h3><p>نرحب برأيك الحقيقي بعد تجربة المنتج.</p><a class="secondary" href="${whatsappLink("أود مشاركة تجربتي مع "+product.name)}" target="_blank" rel="noopener">أرسل رأيك على واتساب</a></section>
    </div></div>`;
  const sizeButtons = [...get("product-details").querySelectorAll(".pp-size")];
  let selectedSku = selectedOption ? skuFor(product, selectedOption) : skuFor(product, product.options[0]);
  const updateVariant = () => {
    const option = variants.get(selectedSku).option;
    const [label, price, , sku, variantPhoto] = option;
    sizeButtons.forEach(button => {
      const on = button.dataset.sku === selectedSku;
      button.setAttribute("aria-checked", String(on));
      button.classList.toggle("on", on);
    });
    const image = variantPhoto ?? product.image;
    get("variant-photo").innerHTML = image
      ? photo(image, product.components ? "detail-photo detail-offer-photo" : "detail-photo") + (product.imageNote ? `<p class="photo-note">${product.imageNote}</p>`
        : product.options.length > 1 && !variantPhoto
          ? '<p class="photo-note">الصورة للتعريف بالمنتج. اختر حجم العبوة من الأسفل.</p>' : "")
      : photo(null,"detail-photo");
    const gallery = [...new Set([image, ...(product.gallery ?? [])].filter(Boolean))];
    if (gallery.length > 1) {
      get("variant-photo").insertAdjacentHTML("beforeend", `<div class="product-gallery" role="group" aria-label="صور المنتج">${gallery.map((name, i) => `<button type="button" data-gallery-image="${name}" aria-label="صورة ${number.format(i + 1)} من ${product.name}" aria-pressed="${i === 0}">${photo(name)}</button>`).join("")}</div>`);
      get("variant-photo").querySelectorAll("[data-gallery-image]").forEach(button => button.addEventListener("click", () => {
        get("variant-photo").querySelector(".detail-photo").src = "assets/" + button.dataset.galleryImage + ".webp";
        get("variant-photo").querySelectorAll("[data-gallery-image]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      }));
    }
    get("variant-price").textContent = money(price);
    const old = option[5];
    get("variant-old").hidden = !old || old <= price;
    get("variant-save").hidden = get("variant-old").hidden;
    if (!get("variant-old").hidden) {
      get("variant-old").textContent = money(old);
      get("variant-save").textContent = "وفّرت " + money(old - price);
    }
    get("variant-unit").textContent = unitPrice(label, price);
    get("variant-size-save").textContent=sizeSaving(product,option);
    get("spec-size").textContent = label;
    get("spec-code").textContent = masterSkuFor(product, option);
    get("spec-code-row").hidden = !masterSkuFor(product, option);
    activeCrossSellKey=selectedSku;activeCrossSellContext=activeCategory==="natural-oils"?"care":activeCategory==="pantry"?"food":"";refreshCrossSell();
  };
  sizeButtons.forEach(button => button.addEventListener("click", () => {
    selectedSku = button.dataset.sku;
    history.replaceState(null, "", optionHash(product, variants.get(selectedSku).option));
    updateVariant();
  }));
  get("add-product").addEventListener("click", () => {
    changeQuantity(selectedSku, 1);
    get("product-dialog").close();
    get("status").textContent = "اتضاف للسلة: " + product.name;
    get("status").hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => { get("status").hidden = true; }, 2600);
  });
  updateVariant();
  if (!get("product-dialog").open) get("product-dialog").showModal();
}

function currentLines() {
  return Object.entries(cart).flatMap(([key, quantity]) => {
    const variant = variants.get(key);
    if (!variant) return [];
    const {product, option:[label, price, weight, sku]} = variant;
    return [{key, name:transactionName(product), label, price, weight, sku, image:variant.option[4]??product.image, masterSku:product.masterSkus?.[sku], quantity}];
  });
}

function changeQuantity(key, change) {
  const quantity = currentLines().find(line => line.key === key)?.quantity ?? 0;
  const next = Math.min(quantity + change, 99);
  if (next>quantity) trackShop("add_to_cart",{items:[{...itemEvent(key),quantity:next-quantity}]});
  if (next<quantity) trackShop("remove_from_cart",{items:[{...itemEvent(key),quantity:quantity-Math.max(0,next)}]});
  if (next > 0) cart[key] = next;
  else delete cart[key];
  saveCart();
}

function saveCart() {
  try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch {}
  renderCart(); refreshCardQuantities(); if(get("product-dialog").open)refreshCrossSell();
}

function addCartSelection(keys) {
  if (keys.some(key => !variants.has(key) || (cart[key] ?? 0) >= 99)) return false;
  for (const key of keys) cart[key] = (cart[key] ?? 0) + 1;
  trackShop("add_to_cart",{items:keys.map(key=>({...itemEvent(key),quantity:1}))});
  saveCart();
  return true;
}

function summarize(lines) {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const zone = zones[get("shipping-zone").value];
  const weight = lines.reduce((sum, line) => sum + (line.weight ?? 0) * line.quantity, 0);
  const needsConfirmation = lines.some(line => line.weight === null) || weight >= 2000;
  const shipping = zone && lines.length && !needsConfirmation ? zone[1] : null;
  return {subtotal, zone, needsConfirmation, shipping};
}

function renderCart() {
  const lines = currentLines();
  const {subtotal, zone, needsConfirmation, shipping} = summarize(lines);
  get("cart-count").textContent = number.format(lines.reduce((sum, line) => sum + line.quantity, 0));
  get("bn-count").textContent = get("cart-count").textContent;
  updateFreeShip(subtotal);
  get("cart-lines").innerHTML = lines.map(line => `
    <div class="cart-line v23-cart-line">${photo(line.image,"v23-cart-thumb")}<div><strong>${line.name}</strong><small>${line.label} · ${money(line.price * line.quantity)}</small></div>
    <div class="quantity"><button type="button" data-quantity="${line.key}" data-change="-1" aria-label="تقليل كمية ${line.name}">−</button><span>${number.format(line.quantity)}</span><button type="button" data-quantity="${line.key}" data-change="1" aria-label="زيادة كمية ${line.name}">+</button></div></div>`).join("") || "<p>السلة فاضية.</p>";
  const suggested=new Map();for(const line of lines)for(const r of relatedVariants(line.key))if(!suggested.has(r.key))suggested.set(r.key,r);const extra=[...suggested.values()].slice(0,3);
 get("cart-related").innerHTML=extra.length?`<h3>ممكن تحتاج كمان</h3><div class="v23-cart-related">${extra.map(r=>`<div>${photo(r.option[4]??r.product.image)}<b>${r.product.name}</b>${packName(r.product)}<small>${r.option[0]} · ${money(r.option[1])}</small><button type="button" class="secondary" data-add-card="${r.key}" data-cross-cart="true">+ أضف</button></div>`).join("")}</div>`:"";
  get("checkout-details").hidden=!lines.length;
  get("shipping-info").textContent = zone && lines.length
    ? (needsConfirmation ? "هنأكد سعر الشحن على واتساب بعد مراجعة الوزن بالتغليف." : "مدة التوصيل: " + zone[2] + " · التقدير بيتأكد بعد وزن الشحنة بالتغليف.")
    : (lines.length ? "اختر المنطقة لعرض تقدير الشحن." : "");
  get("cart-totals").innerHTML = `
    <div><dt>المنتجات</dt><dd>${money(subtotal)}</dd></div>
    <div><dt>تقدير الشحن</dt><dd>${shipping !== null ? money(shipping) : (zone && lines.length ? "يتأكد على واتساب" : "—")}</dd></div>
    <div><dt>${shipping !== null ? "الإجمالي التقديري" : "إجمالي المنتجات قبل الشحن"}</dt><dd>${money(subtotal + (shipping ?? 0))}</dd></div>`;
  const link = get("send-order");
  link.hidden = !lines.length;
  get("order-note").hidden = !lines.length;
  get("order-fallback").hidden = !lines.length;
  get("copy-order-status").textContent = "";
  if (!lines.length) {
    link.removeAttribute("href");
    return;
  }
  const clean = id => get(id).value.trim().replace(/[\r\n]+/g," ");
  const summary = [
    "أهلًا، أود الطلب من متجر بيت الهنا.",
    ...(clean("checkout-name")?["الاسم: "+clean("checkout-name")]:[]),
    ...(clean("checkout-phone")?["الموبايل: "+clean("checkout-phone")]:[]),
    ...(clean("checkout-address")?["العنوان: "+clean("checkout-address")]:[]),
    ...(clean("checkout-code")?["كود مطلوب التحقق منه: "+clean("checkout-code")]:[]),
    ...lines.map(line => `• ${number.format(line.quantity)} × ${line.name} (${line.label}${line.masterSku ? " · " + line.masterSku : line.sku === null ? "" : " · كود " + number.format(line.sku)}) — ${money(line.price * line.quantity)}`),
    "المنتجات: " + money(subtotal),
    "المنطقة: " + (zone?.[0] ?? "تتحدد عند التأكيد"),
    "الشحن: " + (shipping === null ? "يتأكد مع فريق بيت الهنا" : money(shipping) + " تقديريًا"),
    ...(shipping === null ? [] : ["الإجمالي التقديري: " + money(subtotal + shipping)]),
    "يرجى تأكيد التوفر والإجمالي النهائي."
  ].join("\n");
  link.href = whatsappLink(summary);
  get("order-summary").value = summary;
}

function syncProductFromUrl() {
  const hash = location.hash;
  const variant = /^#sku=\d+$/.test(hash) ? variants.get("sku-" + hash.slice(5)) : null;
  const product = variant?.product ?? (hash.startsWith("#product=") ? catalog.get(hash.slice(9)) : null);
  const dialog = get("product-dialog");
  if (product && (!dialog.open || displayedProduct !== product.id || variant)) {
    showProduct(product, variant?.option);
  } else if (!product && dialog.open) {
    dialog.close();
  }
}
function isProductHash(hash) {
  return hash.startsWith("#product=") || hash.startsWith("#sku=");
}
get("product-dialog").addEventListener("close", () => {
  if (get("product-dialog").open) return;
  displayedProduct = undefined;
  if (isProductHash(location.hash)) {
    history.replaceState(null, "", location.pathname + location.search + returnHash);
  }
});
window.addEventListener("hashchange", syncProductFromUrl);

get("category-grid").innerHTML = categories.map(([id, label, image, en]) => {
  const images = [...new Set((categoryArtwork[id] ?? []).map(key => catalog.get(key)).filter(Boolean).map(p => p.image ?? p.options.find(o=>o[4])?.[4]).filter(Boolean))].slice(0,4);
  return `<button type="button" class="category master-category" data-category="${id}"><div class="cat-circle cat-composition cat-${images.length}">${images.length ? images.map(im => photo(im)).join("") : photo(image)}</div><span>${label}</span><small lang="en" dir="ltr">${en}</small></button>`;
}).join("");
get("v24-menu-categories").innerHTML=categories.map(([id,label,image,en])=>{const group=(websiteCategoryOrder[id]??[]).map(k=>catalog.get(k)).filter(Boolean);return `<details class="v24-menu-group"><summary><span>${label}<small lang="en">${en}</small></span><span aria-hidden="true">⌄</span></summary><button type="button" class="v24-menu-all" data-category="${id}">عرض القسم بالكامل</button><div class="v24-menu-products">${group.map(p=>`<details class="v24-menu-product"><summary><span class="v25-menu-name">${p.name}${p.packaging?`<small>${p.packaging}</small>`:""}</span><span>${number.format(p.options.length)}</span></summary>${p.options.map(o=>`<a data-product="${p.id}" data-menu-category="${id}" href="${optionHash(p,o)}"><span>${o[0]}</span><b>${money(o[1])}</b></a>`).join("")}</details>`).join("")}</div></details>`;}).join("");
get("side-menu").addEventListener("click",event=>{const link=event.target.closest("[data-menu-category]"),btn=event.target.closest("[data-category]");if(link)activeCategory=link.dataset.menuCategory;if(link||btn){document.body.classList.remove("menu-open");get("menu-btn").setAttribute("aria-expanded","false");}});
get("filters").innerHTML = [["all","الكل"], ...categories].map(([id,label]) =>
  `<button type="button" data-filter="${id}" aria-pressed="${id === "all"}">${label}</button>`).join("");
get("catalog-category").replaceChildren(...[["all", "كل الأقسام"], ...categories].map(([id, label]) => new Option(label, id)));
get("catalog-category").addEventListener("change", event => selectCategory(event.target.value, false));
for (const [id, [label]] of Object.entries(zones)) get("shipping-zone").add(new Option(label,id));

document.addEventListener("click", event => {
  const productLink = event.target.closest("a[data-product]");
  if (productLink && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    returnHash = isProductHash(location.hash) ? "" : location.hash;
    history.pushState(null, "", productLink.hash);
    syncProductFromUrl();
    return;
  }
  const data = event.target.closest("button")?.dataset;
  if (!data) return;
  if (data.need === "breakfast") { selectCategory("all",false); activeNeed="breakfast"; setView("shop"); get("search").value=""; renderCatalog(); get("shop").scrollIntoView(); }
  if (data.category) selectCategory(data.category, true);
  if (data.filter) selectCategory(data.filter, false);
  if (data.close) get(data.close).close();
  if (data.quantity) {
    changeQuantity(data.quantity, Number(data.change));
    const replacement = [...get("cart-lines").querySelectorAll("button")].find(button =>
      button.dataset.quantity === data.quantity && button.dataset.change === data.change);
    (replacement ?? get("shipping-zone")).focus();
  }
});

function openCart() {
  trackShop("begin_checkout",{currency:"EGP",items:currentLines().map(l=>({...itemEvent(l.key),quantity:l.quantity}))});
  renderCart();
  get("cart-dialog").showModal();
}
get("open-cart").addEventListener("click", openCart);

get("shipping-zone").addEventListener("change", renderCart);
for(const id of ["checkout-name","checkout-phone","checkout-address","checkout-code"]) get(id).addEventListener("input", renderCart);
get("send-order").addEventListener("click",()=>trackShop("whatsapp_handoff",{currency:"EGP",value:currentLines().reduce((n,l)=>n+l.price*l.quantity,0),items:currentLines().map(l=>({...itemEvent(l.key),quantity:l.quantity}))}));
get("search").addEventListener("input", () => {
  if (get("search").value.trim()) {activeNeed=""; setView("shop");}
  renderCatalog();
});
get("catalog-sort").addEventListener("change", renderCatalog);
get("price-min").addEventListener("input", renderCatalog);
get("price-max").addEventListener("input", renderCatalog);
get("clear-filters").addEventListener("click", () => {
  get("search").value = "";
  get("price-min").value = "";
  get("price-max").value = "";
  get("catalog-sort").value = "";
  selectCategory("all", false);
});
get("cart-update").hidden = !reviewedOldCart;
renderFeatured();
renderHoneyOffers();
renderCatalog();
renderCart();
syncProductFromUrl();
if (location.hash === "#shop") setView("shop");

get("copy-order").addEventListener("click", async () => {
  const summary = get("order-summary");
  try {
    await navigator.clipboard.writeText(summary.value);
    get("copy-order-status").textContent = "تم نسخ ملخص الطلب. أرسله في محادثة بيت الهنا عبر واتساب.";
  } catch {
    get("order-fallback").querySelector("details").open = true;
    summary.focus();
    summary.select();
    get("copy-order-status").textContent = "اضغط نسخ من القائمة لنسخ الملخص المحدد، وأرسل الرسالة إلى الرقم الظاهر.";
  }
});


/* ===== Added on branch: facts the owner must supply (leave null until he does) ===== */

function toast(message) {
  get("status").textContent = message;
  get("status").hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { get("status").hidden = true; }, 2600);
}

function updateFreeShip(subtotal) {
  const box = get("free-ship");
  if (typeof FREE_SHIPPING_MIN !== "number" || !subtotal) { box.hidden = true; return; }
  const left = Math.max(0, FREE_SHIPPING_MIN - subtotal);
  box.hidden = false;
  get("free-ship-text").textContent = left > 0
    ? "تبقّى " + money(left) + " للشحن المجاني"
    : "الشحن مجاني لطلبك";
  get("free-ship-fill").style.width = Math.min(100, subtotal / FREE_SHIPPING_MIN * 100) + "%";
}

/* add to cart straight from a product card */
document.addEventListener("click", event => {
  const button = event.target.closest("button[data-add-card]");
  if (!button) return;
  const key = button.dataset.addCard;
  const variant = variants.get(key);
  if (!variant || !addCartSelection([key])) return;
  if(button.dataset.crossCart)trackShop("cross_sell_cart_add",{items:[itemEvent(key)]});
  toast("أُضيف إلى السلة: " + variant.product.name);
});

/* instant search suggestions */
const suggBox = get("search-sugg");
function renderSuggestions() {
  const terms = searchTokens(get("search").value);
  if (!terms.length) { suggBox.hidden = true; suggBox.innerHTML = ""; return; }
  const hits = products
    .map(product => ({product, options: matchingOptions(product, terms)}))
    .filter(({options}) => options.length);
  if (!hits.length) {
    suggBox.innerHTML = '<p class="sugg-empty">لا يوجد منتج بهذا الاسم. جرّب كلمة أخرى أو اسأل عبر واتساب.</p>';
    suggBox.hidden = false;
    return;
  }
  suggBox.innerHTML = hits.slice(0, 6).map(({product, options}) => {
    const cheapest = Math.min(...options.map(([, price]) => price));
    const href = options.length === 1 ? optionHash(product, options[0]) : productHash(product.id);
    const image = options.find(option => option[4])?.[4] ?? product.image;
    return `<a role="option" class="sugg-item" data-product="${product.id}" href="${href}">${image ? `<img src="assets/${image}.webp" alt="" loading="lazy">` : `<span class="sugg-noimg"></span>`}<span class="sugg-name">${product.name}${englishName(product)}${packName(product)}</span><span class="sugg-price">${options.length > 1 ? "من " : ""}${money(cheapest)}</span></a>`;
  }).join("") + (hits.length > 6 ? `<a class="sugg-all" href="#shop">شاهد كل النتائج (${number.format(hits.length)})</a>` : "");
  suggBox.hidden = false;
}
get("search").addEventListener("input", renderSuggestions);
get("search").addEventListener("focus", renderSuggestions);
get("search").addEventListener("keydown", event => { if (event.key === "Escape") suggBox.hidden = true; });
document.addEventListener("click", event => {
  if (event.target.closest(".sugg-item, .sugg-all")) { suggBox.hidden = true; return; }
  if (!event.target.closest(".searchbar")) suggBox.hidden = true;
});

/* bottom nav: cart */
get("bn-cart").addEventListener("click", openCart);

/* floats auto-hide while scrolling down so they never cover prices/buttons */
(function(){
  var lastY=window.scrollY,ticking=false;
  window.addEventListener('scroll',function(){
    if(ticking)return;ticking=true;
    requestAnimationFrame(function(){
      var y=window.scrollY;
      if(y>lastY+12&&y>180)document.body.classList.add('floats-hidden');
      else if(y<lastY-12||y<=180)document.body.classList.remove('floats-hidden');
      lastY=y;ticking=false;
    });
  },{passive:true});
})();

/* ===== v35: recipes section — chips, pagination, cards, recipe dialog, share ===== */
(function () {
  if (typeof recipes === "undefined" || !recipes.length) return;
  var PAGE = 12;
  var catLabel = new Map(recipeCategories.map(function (c) { return [c[0], c[1]]; }));
  var byId = new Map(recipes.map(function (r) { return [r.id, r]; }));
  var filter = "all", pageNo = 1, query = "", openId = null, tab = "ingredients", qty = {};

  var cards = get("recipe-cards");
  var chips = get("recipe-chips");
  var pager = get("recipe-pager");
  var empty = get("recipe-empty");
  var dialog = get("recipe-dialog");
  var dbody = get("recipe-dialog-body");
  var shareMenu = get("recipe-share-menu");
  if (!cards || !dialog) return;

  var entryOf = function (id) {
    var p = catalog.get(id);
    if (!p || !p.options || !p.options.length) return null;
    var opt = p.options[0];
    return { key: skuFor(p, opt), product: p, option: opt };
  };
  var entriesOf = function (r) {
    return r.products.map(entryOf).filter(function (e) { return e && variants.has(e.key); });
  };
  var countLabel = function (n) { return n === 1 ? "منتج واحد" : n === 2 ? "منتجان" : number.format(n) + " منتجات"; };
  var urlOf = function (id) { return location.origin + "/recipes/" + id + ".html"; };

  var cartIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>';
  var shareIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8 15.8 6.7M8.2 13.2l7.6 4.1"/></svg>';
  var dishIcon = '<svg class="recipe-ph" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18h16M6 18a6 6 0 0 1 12 0M12 12v-2M10.5 10h3"/></svg>';

  function cardHTML(r) {
    var n = entriesOf(r).length;
    return '<article class="recipe-tile" id="tile-' + r.id + '">' +
      '<div class="recipe-tile-photo"><img src="' + r.photo + '" alt="' + r.title + '" loading="lazy" onerror="this.parentNode.classList.add(\'no-photo\')">' + dishIcon +
        '<span class="recipe-tile-num">' + number.format(r.num) + '</span></div>' +
      '<div class="recipe-tile-body">' +
        '<h4>' + r.title + '</h4>' +
        '<p class="recipe-tile-count">' + (n ? countLabel(n) + ' من بيت الهنا' : 'وصفة من مطبخ الهنا') + '</p>' +
        '<button type="button" class="recipe-add" data-recipe-add="' + r.id + '">' + cartIcon + 'أضف منتجات الوصفة للسلة</button>' +
        '<div class="recipe-tile-foot">' +
          '<button type="button" class="recipe-open" data-recipe-open="' + r.id + '">عرض الوصفة <span aria-hidden="true">←</span></button>' +
          '<button type="button" class="recipe-share-btn" data-recipe-share="' + r.id + '">' + shareIcon + 'شارك الوصفة مع من تحب</button>' +
        '</div>' +
      '</div></article>';
  }

  function kidsHTML() {
    return '<article class="recipe-tile recipe-tile-kids" id="recipe-kids">' +
      '<span class="kids-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-3zM7 10V8a5 5 0 0 1 10 0v2M9 5.5V3.5M15 5.5V3.5"/></svg></span>' +
      '<h4>وصفات الأطفال</h4><span class="kids-soon">قريبًا</span><p>أفكار لوجبات الصغار</p></article>';
  }

  function visible() {
    var q = query.trim().toLowerCase();
    return recipes.filter(function (r) {
      if (filter !== "all" && r.cat !== filter) return false;
      if (!q) return true;
      var hay = [r.title].concat(r.ings.map(function (i) { return i.t; }))
        .concat(r.products.map(function (s) { return variants.has(s) ? variants.get(s).product.name : ""; })).join(" ");
      return hay.toLowerCase().indexOf(q) !== -1;
    });
  }

  function renderChips() {
    var html = recipeCategories.map(function (c) {
      return '<button type="button" class="recipe-chip' + (c[0] === filter ? " on" : "") + '" data-recipe-cat="' + c[0] + '" aria-pressed="' + (c[0] === filter) + '">' + c[1] + '</button>';
    });
    html.push('<button type="button" class="recipe-chip recipe-chip-soon" data-recipe-soon="1" aria-pressed="false">وصفات الأطفال<span class="soon-badge">قريباً</span></button>');
    chips.innerHTML = html.join("");
  }

  function renderPager(count) {
    if (count <= 1) { pager.hidden = true; pager.innerHTML = ""; return; }
    pager.hidden = false;
    var html = ['<button type="button" data-recipe-page="' + (pageNo - 1) + '"' + (pageNo === 1 ? " disabled" : "") + '>السابق</button>'];
    for (var p = 1; p <= count; p++) {
      html.push('<button type="button" data-recipe-page="' + p + '" class="' + (p === pageNo ? "on" : "") + '"' + (p === pageNo ? ' aria-current="page"' : "") + '>' + number.format(p) + '</button>');
    }
    html.push('<button type="button" data-recipe-page="' + (pageNo + 1) + '"' + (pageNo === count ? " disabled" : "") + '>التالي</button>');
    pager.innerHTML = html.join("");
  }

  function render() {
    var list = visible();
    var pages = [];
    if (list.length) {
      var first = list.length > PAGE ? PAGE - 1 : list.length;
      pages.push(list.slice(0, first));
      for (var i = first; i < list.length; i += PAGE) pages.push(list.slice(i, i + PAGE));
    }
    if (!pages.length) pages.push([]);
    if (pageNo > pages.length) pageNo = pages.length;
    if (pageNo < 1) pageNo = 1;
    var current = pages[pageNo - 1];
    var html = current.map(cardHTML);
    if (pageNo === 1 && current.length) html.push(kidsHTML());
    cards.innerHTML = html.join("");
    empty.hidden = !!current.length;
    renderChips();
    renderPager(pages.length);
  }

  function totalOf(r) {
    return entriesOf(r).reduce(function (sum, e) { return sum + e.option[1] * (qty[e.key] || 0); }, 0);
  }
  function updateTotal() {
    var el = get("rd-total");
    var r = byId.get(openId);
    if (!el || !r) return;
    var units = entriesOf(r).reduce(function (c, e) { return c + (qty[e.key] || 0); }, 0);
    el.textContent = units ? "إجمالي منتجات الوصفة: " + money(totalOf(r)) : "اختر كمية منتج واحد على الأقل";
  }

  function panelHTML(r) {
    var ings = r.ings.map(function (i) {
      var linked = i.sku ? entryOf(i.sku) : null;
      return '<li class="rd-ing' + (linked ? " has-product" : "") + '">' + i.t +
        (linked ? '<a class="rd-ing-link" data-product="' + linked.product.id + '" href="' + productHash(linked.product.id) + '">' + linked.product.name + ' ←</a>' : "") + '</li>';
    }).join("");
    var prods = entriesOf(r).map(function (v) {
      var key = v.key, p = v.product;
      return '<div class="rd-product">' +
        '<div class="rd-product-photo">' + photo(p.image) + '</div>' +
        '<div class="rd-product-copy"><strong>' + transactionName(p) + '</strong><small>' + v.option[0] + ' · ' + money(v.option[1]) + '</small>' +
          '<div class="rd-qty" role="group" aria-label="كمية ' + p.name + '">' +
            '<button type="button" data-rd-qty="' + key + '" data-step="-1" aria-label="تقليل كمية ' + p.name + '">−</button>' +
            '<span data-rd-qty-val="' + key + '">' + number.format(qty[key] || 0) + '</span>' +
            '<button type="button" data-rd-qty="' + key + '" data-step="1" aria-label="زيادة كمية ' + p.name + '">+</button>' +
          '</div></div>' +
        '<a class="rd-product-link" data-product="' + p.id + '" href="' + productHash(p.id) + '">شوف المنتج ←</a>' +
      '</div>';
    }).join("") || '<p class="rd-none">لا توجد منتجات من بيت الهنا مرتبطة بهذه الوصفة.</p>';
    return '<div class="rd-panel" id="rd-panel-ingredients" role="tabpanel" aria-labelledby="rd-tab-ingredients"' + (tab === "ingredients" ? "" : " hidden") + '><ul class="rd-ings">' + ings + '</ul></div>' +
      '<div class="rd-panel" id="rd-panel-method" role="tabpanel" aria-labelledby="rd-tab-method"' + (tab === "method" ? "" : " hidden") + '><p class="rd-method">' + r.method + '</p></div>' +
      '<div class="rd-panel" id="rd-panel-products" role="tabpanel" aria-labelledby="rd-tab-products"' + (tab === "products" ? "" : " hidden") + '><div class="rd-products">' + prods + '</div></div>';
  }

  function dialogHTML(r) {
    var tabs = [["ingredients", "المكونات"], ["method", "الطريقة"], ["products", "المنتجات"]];
    return '<div class="rd-hero"><img src="' + r.photo + '" alt="' + r.title + '" loading="lazy" onerror="this.parentNode.classList.add(\'no-photo\')">' + dishIcon + '</div>' +
      '<div class="rd-head"><h3 id="recipe-dialog-title">' + r.title + '</h3><p class="rd-meta"><span>' + (catLabel.get(r.cat) || "") + '</span><span>الوقت: ' + r.time + '</span><span>' + countLabel(entriesOf(r).length) + ' من بيت الهنا</span></p></div>' +
      '<div class="rd-tabs" role="tablist">' + tabs.map(function (t) {
        return '<button type="button" role="tab" id="rd-tab-' + t[0] + '" aria-selected="' + (t[0] === tab) + '" aria-controls="rd-panel-' + t[0] + '" class="rd-tab' + (t[0] === tab ? " on" : "") + '" data-rd-tab="' + t[0] + '">' + t[1] + '</button>';
      }).join("") + '</div>' +
      panelHTML(r) +
      '<div class="rd-foot"><p class="rd-total" id="rd-total"></p>' +
        '<button type="button" class="recipe-add" data-rd-add="' + r.id + '">' + cartIcon + 'أضف منتجات الوصفة للسلة</button>' +
        '<button type="button" class="recipe-share-btn rd-share" data-recipe-share="' + r.id + '">' + shareIcon + 'شارك الوصفة مع من تحب</button>' +
      '</div>';
  }

  function openRecipe(id) {
    var r = byId.get(id);
    if (!r) return;
    openId = id; tab = "ingredients"; qty = {};
    entriesOf(r).forEach(function (e) { qty[e.key] = 1; });
    dbody.innerHTML = dialogHTML(r);
    updateTotal();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  function setTab(next) {
    tab = next;
    ["ingredients", "method", "products"].forEach(function (name) {
      var btn = get("rd-tab-" + name), panel = get("rd-panel-" + name);
      if (btn) { btn.classList.toggle("on", name === tab); btn.setAttribute("aria-selected", String(name === tab)); }
      if (panel) panel.hidden = name !== tab;
    });
  }

  function addToCart(id, quantities) {
    var r = byId.get(id);
    if (!r) return 0;
    var added = 0;
    entriesOf(r).forEach(function (e) {
      var key = e.key;
      var want = quantities ? (quantities[key] || 0) : 1;
      if (want <= 0) return;
      var current = cart[key] || 0;
      var next = Math.min(current + want, 99);
      if (next === current) return;
      cart[key] = next;
      added += 1;
    });
    if (added) saveCart();
    return added;
  }

  function closeShare() { shareMenu.hidden = true; }

  function openShare(id, anchor) {
    shareMenu.dataset.recipe = id;
    var host = (anchor.closest && anchor.closest("dialog")) || document.body;
    if (shareMenu.parentNode !== host) host.appendChild(shareMenu);
    shareMenu.hidden = false;
    shareMenu.style.visibility = "hidden";
    shareMenu.style.top = "0px";
    shareMenu.style.left = "0px";
    var box = shareMenu.getBoundingClientRect();
    var w = box.width || 180, h = box.height || 152;
    var r = anchor.getBoundingClientRect();
    var vw = Math.min(window.innerWidth || 0, document.documentElement.clientWidth || 0) || 360;
    var vh = Math.min(window.innerHeight || 0, document.documentElement.clientHeight || 0) || 720;
    var top = r.bottom + 8;
    var left = r.left + (r.width / 2) - (w / 2);
    left = Math.max(8, Math.min(left, vw - w - 8));
    if (top + h > vh - 8) top = Math.max(8, Math.min(r.top - h - 8, vh - h - 8));
    shareMenu.style.top = top + "px";
    shareMenu.style.left = left + "px";
    shareMenu.style.visibility = "visible";
  }

  function copyLink(url) {
    var done = function (ok) { toast(ok ? "تم نسخ رابط الوصفة" : "تعذر النسخ. الرابط: " + url); };
    var settled = false;
    var timer = setTimeout(function () { if (settled) return; settled = true; legacyCopy(url, done); }, 500);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(
        function () { if (settled) return; settled = true; clearTimeout(timer); done(true); },
        function () { if (settled) return; settled = true; clearTimeout(timer); legacyCopy(url, done); });
      return;
    }
    settled = true;
    clearTimeout(timer);
    legacyCopy(url, done);
  }

  function legacyCopy(url, done) {
    var ta = document.createElement("textarea");
    ta.value = url; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove(); done(ok);
  }

  function doShare(kind) {
    var r = byId.get(shareMenu.dataset.recipe);
    if (!r) return;
    var url = urlOf(r.id);
    if (kind === "wa") window.open("https://wa.me/?text=" + encodeURIComponent(r.title + " — وصفة من بيت الهنا\n" + url), "_blank", "noopener");
    else if (kind === "fb") window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url), "_blank", "noopener");
    else copyLink(url);
    closeShare();
  }

  function topOfView() {
    document.body.setAttribute("data-view", "recipes");
    window.scrollTo({ top: 0 });
    requestAnimationFrame(function () { window.scrollTo({ top: 0 }); });
    setTimeout(function () { window.scrollTo({ top: 0 }); }, 90);
  }

  function syncFromUrl() {
    var m = /^#recipe=(r\d{2})$/.exec(location.hash);
    if (!m || !byId.has(m[1])) return;
    topOfView();
    openRecipe(m[1]);
  }

  document.addEventListener("click", function (event) {
    var el = event.target.closest ? event.target.closest("[data-recipe-cat],[data-recipe-page],[data-recipe-add],[data-recipe-open],[data-recipe-share],[data-recipe-soon],[data-rd-tab],[data-rd-qty],[data-rd-add],[data-share]") : null;
    if (!el) { if (!shareMenu.hidden) closeShare(); return; }
    var d = el.dataset;
    if (d.recipeCat) { filter = d.recipeCat; pageNo = 1; render(); return; }
    if (d.recipePage) {
      pageNo = Number(d.recipePage);
      render();
      cards.scrollIntoView({ block: "start", behavior: "smooth" });
      return;
    }
    if (d.recipeSoon) {
      var kids = get("recipe-kids");
      if (kids) kids.scrollIntoView({ block: "center", behavior: "smooth" });
      toast("وصفات الأطفال قريبًا");
      return;
    }
    if (d.recipeOpen) { openRecipe(d.recipeOpen); return; }
    if (d.recipeAdd) { toast(addToCart(d.recipeAdd) ? "تمت إضافة منتجات الوصفة إلى السلة" : "هذه المنتجات في السلة بالكمية القصوى"); return; }
    if (d.rdAdd) { toast(addToCart(openId, qty) ? "تمت إضافة منتجات الوصفة إلى السلة" : "اختر كمية أولًا"); return; }
    if (d.rdTab) { setTab(d.rdTab); return; }
    if (d.rdQty) {
      var key = d.rdQty;
      qty[key] = Math.min(Math.max((qty[key] || 0) + Number(d.step), 0), 99);
      var span = dbody.querySelector('[data-rd-qty-val="' + key + '"]');
      if (span) span.textContent = number.format(qty[key]);
      updateTotal();
      return;
    }
    if (d.recipeShare) { openShare(d.recipeShare, el); return; }
    if (d.share) { doShare(d.share); return; }
  });

  document.addEventListener("keydown", function (event) { if (event.key === "Escape" && !shareMenu.hidden) closeShare(); });
  window.addEventListener("scroll", function () { if (!shareMenu.hidden) closeShare(); }, { passive: true });
  window.addEventListener("resize", function () { if (!shareMenu.hidden) closeShare(); });

  var search = get("recipe-search");
  if (search) search.addEventListener("input", function () { query = search.value; pageNo = 1; render(); });

  dialog.addEventListener("close", function () {
    openId = null;
    if (/^#recipe=/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  });

  window.addEventListener("hashchange", syncFromUrl);
  if (location.hash === "#recipes") topOfView();
  render();
  syncFromUrl();
})();

(function(){const rail=get("category-grid"),prev=get("category-prev"),next=get("category-next"),pause=get("category-pause"),top=get("v24-back-top"),reduce=window.matchMedia("(prefers-reduced-motion: reduce)");let paused=reduce.matches,hover=false,focus=false,visible=true,manualUntil=0;function updatePause(){pause.textContent=paused?"▶":"Ⅱ";pause.setAttribute("aria-pressed",String(paused));pause.setAttribute("aria-label",paused?"تشغيل حركة الأقسام":"إيقاف حركة الأقسام");}function move(dir,manual=false){if(manual)manualUntil=Date.now()+8000;const max=Math.max(0,rail.scrollWidth-rail.clientWidth);if(max<2)return;const pos=Math.abs(rail.scrollLeft),step=(rail.firstElementChild?.getBoundingClientRect().width??110)+12;const target=dir>0?(pos>=max-8?0:Math.min(max,pos+step)):(pos<=8?max:Math.max(0,pos-step));rail.scrollTo({left:-target,behavior:reduce.matches?"auto":"smooth"});}prev.addEventListener("click",()=>move(-1,true));next.addEventListener("click",()=>move(1,true));pause.addEventListener("click",()=>{paused=!paused;updatePause();});rail.addEventListener("pointerenter",()=>hover=true);rail.addEventListener("pointerleave",()=>hover=false);rail.addEventListener("focusin",()=>focus=true);rail.addEventListener("focusout",e=>{focus=rail.contains(e.relatedTarget);});rail.addEventListener("touchstart",()=>manualUntil=Date.now()+10000,{passive:true});if("IntersectionObserver" in window)new IntersectionObserver(e=>visible=e[0].isIntersecting,{threshold:.2}).observe(rail);setInterval(()=>{if(!paused&&!hover&&!focus&&visible&&!document.hidden&&Date.now()>manualUntil&&!document.querySelector("dialog[open]")&&!document.body.classList.contains("menu-open"))move(1);},3400);reduce.addEventListener?.("change",e=>{if(e.matches){paused=true;updatePause();}});updatePause();function updateTop(){top.hidden=window.scrollY<280;}window.addEventListener("scroll",updateTop,{passive:true});updateTop();top.addEventListener("click",()=>window.scrollTo({top:0,behavior:reduce.matches?"auto":"smooth"}));})();

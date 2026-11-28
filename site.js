// Fills in names / links from config.js so you only edit one file.
const C = window.TVP;
document.querySelectorAll("[data-name]").forEach(e => e.textContent = C.modName);
document.querySelectorAll("[data-owner]").forEach(e => e.textContent = C.owner);
document.querySelectorAll("[data-contact]").forEach(e => { e.textContent = C.contact; e.href = "mailto:" + C.contact; });
document.querySelectorAll("[data-price]").forEach(e => e.textContent = C.price);
document.querySelectorAll("[data-mod]").forEach(e => e.href = C.modUrl);
document.querySelectorAll("[data-buy]").forEach(e => {
  if (C.checkoutUrl) e.href = C.checkoutUrl; else { e.setAttribute("aria-disabled", "true"); e.textContent = "Pro: coming soon"; }
});
document.title = document.title.replace("{name}", C.modName);

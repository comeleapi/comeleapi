(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const trustedHtml = (value) => window.ComeLeApiTrustedHTML(value);
  const ITALIAN_TIMEZONES = new Set(["Europe/Rome", "Europe/San_Marino", "Europe/Vatican"]);

  function resolveLocale() {
    const params = new URLSearchParams(window.location.search);
    const forced = (params.get("lang") || "").trim().toLowerCase();
    if (forced === "it" || forced === "en") return forced;

    const languages = (navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || ""];
    const primaryLanguage = String(languages[0] || "").toLowerCase();
    const browserLooksItalian = primaryLanguage.startsWith("it");
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const timezoneLooksItalian = !timeZone || ITALIAN_TIMEZONES.has(timeZone);

    return browserLooksItalian && timezoneLooksItalian ? "it" : "en";
  }

  function setText(selector, text, ctx = document) {
    const el = $(selector, ctx);
    if (el) el.textContent = text;
  }

  function setHtml(selector, html, ctx = document) {
    const el = $(selector, ctx);
    if (el) el.innerHTML = trustedHtml(html);
  }

  function setAttr(selector, attr, value, ctx = document) {
    const el = $(selector, ctx);
    if (el) el.setAttribute(attr, value);
  }

  function whatsAppUrl(message) {
    return `https://wa.me/393881639306?text=${encodeURIComponent(message)}`;
  }

  if (resolveLocale() !== "en") return;

  document.documentElement.lang = "en";
  document.title = "comeleapi - Useful links";
  setAttr('meta[name="description"]', "content", "Message Sara on WhatsApp and explore her treatments, essential oils guide and essences.");
  setAttr('meta[property="og:title"]', "content", "comeleapi - Useful links");
  const intro = "As a former professional athlete, I bring my experience to working with your body.";
  setAttr('meta[property="og:description"]', "content", intro);
  setAttr('meta[name="twitter:description"]', "content", intro);
  setAttr(".logo-link", "aria-label", "Go to the official comeleapi website");
  setText(".intro", intro);
  setAttr(".links-list", "aria-label", "Main links");

  const copy = {
    "#link-whatsapp": {
      title: "Message me on WhatsApp",
      href: whatsAppUrl("Hi Sara, I do (sport) and I have a problem with (area). I would like information about sports massage.")
    },
    "#link-trattamenti": {
      title: "Discover my treatments",
      href: "../?lang=en#servizi"
    },
    "#guida-oli": {
      title: "<em>The Essential</em>",
      description: "A concise guide to essential oils"
    },
    "#link-sito": {
      title: "Visit the official website",
      description: "Discover the comeleapi method and approach",
      href: "../?lang=en"
    },
    "#link-essenze": {
      title: "Choose your essences",
      href: "../?lang=en#prodotti"
    },
    "#link-instagram": {
      title: "Follow Sara on Instagram",
      description: "Tips, news and wellbeing moments"
    }
  };

  for (const [selector, item] of Object.entries(copy)) {
    const link = $(selector);
    if (!link) continue;
    setHtml("strong", item.title, link);
    if (item.description) setText("small", item.description, link);
    if (item.href) link.setAttribute("href", item.href);
  }

  const downloadBtn = $(".download-action-btn");
  if (downloadBtn) {
    downloadBtn.setAttribute("aria-label", "Download PDF");
  }
})();

/* DEAR — site interactions: navigation, reveal, catalogue, product, bag, forms. */
(() => {
  "use strict";

  const CFG = window.DEAR_CONFIG || {};
  const PAGE = window.DEAR_PAGE || {};
  const LANG = document.documentElement.lang === "en" ? "en" : "ar";
  const IS_AR = LANG === "ar";
  const BAG_KEY = "dear.bag.v1";
  const BAG_TTL = 30 * 24 * 60 * 60 * 1000;
  const MAX_QTY = 5;
  const MAX_MSG = 200;
  const CHANNEL = CFG.channel === "whatsapp" ? "whatsapp" : "instagram";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const STR = {
    ar: {
      added: "تمت الإضافة إلى الحقيبة.",
      viewBag: "عرض الحقيبة",
      chooseOption: "اختر الطقم أولًا.",
      bagTitle: "حقيبتك",
      emptyTitle: "حقيبتك فارغة.",
      emptyBody: "لنبدأ بالمناسبة. اختر هدية تبقى، وأضف كلمتك.",
      shop: "تسوّق الهدايا",
      find: "اختر هدية",
      item: "هدية",
      items: "هدايا",
      giftMessage: "رسالة الهدية",
      giftPlaceholder: "اكتب رسالتك...",
      messageHint: "اختياري — تظهر على بطاقة الهدية.",
      remove: "إزالة",
      qty: "الكمية",
      priceOnRequest: "السعر عند الطلب",
      recipientTitle: "تفاصيل المستلم",
      recipientName: "اسم المستلم",
      recipientCity: "المدينة",
      preferredDate: "التاريخ المفضل (اختياري)",
      preferredTime: "الفترة المفضلة",
      timeFlexible: "مرن",
      timeMorning: "صباحًا",
      timeEvening: "مساءً",
      addressMode: "العنوان",
      addressNow: "سأكتب العنوان الآن",
      addressCoordinate: "أفضّل تنسيق العنوان مع المستلم",
      address: "العنوان",
      addressPlaceholder: "الحي، الشارع، رقم المبنى، أي تفاصيل تساعد",
      sender: "اسم المُهدي (اختياري)",
      notes: "ملاحظات (اختياري)",
      notesPlaceholder: "أي تفاصيل إضافية عن الهدية أو المناسبة",
      privacyNote: "بإرسال الطلب، توافق على سياسة الخصوصية.",
      privacyLink: "سياسة الخصوصية",
      priceHidden: "السعر لا يظهر للمستلم — لا نضع أي سعر أو فاتورة داخل الهدية.",
      causeNote: "مع كل هدية، نُهدي تبرعًا عبر منصة إحسان. نؤكد تفاصيل التبرع معك قبل الطلب.",
      summary: "ملخص الطلب",
      summaryGifts: "الهدايا",
      summaryPrice: "السعر",
      summaryPriceValue: "يُحدَّد معك",
      summaryDelivery: "التوصيل",
      summaryDeliveryValue: "يُنسّق معك",
      summaryTotal: "الإجمالي",
      summaryTotalValue: "يُحدَّد عبر الرسالة",
      summaryNote: "لا يُعدّ الطلب مؤكدًا حتى ترسل الرسالة ونؤكده نحن. لا نطلب أي بيانات دفع على الموقع.",
      submit: "أرسل الطلب",
      submitNote: "سيتم نسخ رسالتك وفتح قناة التواصل لإرسالها.",
      submitNoteWhatsapp: "سيتم فتح واتساب مع رسالتك جاهزة.",
      clear: "مسح الحقيبة",
      clearConfirm: "هل تريد مسح الحقيبة؟",
      required: "هذا الحقل مطلوب.",
      invalidEmail: "أدخل بريدًا إلكترونيًا صحيحًا.",
      formErrors: "راجع الحقول المعلّمة.",
      readyTitle: "تم تجهيز الرسالة.",
      readyBody: "انسخ الرسالة وأرسلها لنا عبر قناة التواصل. سنؤكد لك التوفر والسعر والتوصيل وطريقة الدفع.",
      readyBodyWhatsapp: "أرسل الرسالة عبر واتساب. سنؤكد لك التوفر والسعر والتوصيل وطريقة الدفع.",
      readyNotConfirmed: "لا يُعدّ الطلب مؤكدًا حتى ترسل الرسالة ونؤكده نحن.",
      ref: "مرجع الطلب",
      copy: "نسخ الرسالة",
      copied: "تم نسخ الرسالة.",
      copyFailed: "تعذّر النسخ — انسخ الرسالة يدويًا.",
      openIg: "فتح إنستغرام",
      openWa: "فتح واتساب",
      edit: "تعديل الطلب",
      openBlocked: "إن لم تُفتح النافذة، اضغط زر الفتح.",
      channelIg: "إنستغرام",
      channelWa: "واتساب",
      addressError: "أدخل العنوان أو اختر تنسيق العنوان مع المستلم.",
      recipientNameError: "أدخل اسم المستلم.",
      cityError: "أدخل المدينة.",
      filterEmpty: "لا توجد هدايا بهذه المواصفات حاليًا.",
      filterClear: "مسح الفلاتر",
      finderNewBaby: "هدايا المولود الجديد مناسبة للعائلة كلها — لا نحتاج اختيار لها أو له.",
      formSentTitle: "تم تجهيز رسالتك.",
      formSentBody: "انسخ الرسالة وأرسلها لنا عبر قناة التواصل، وسنعود إليك.",
      formSend: "أرسل الطلب",
      contactSend: "أرسل الرسالة",
      corporateIntro: "طلب هدايا شركات — DEAR",
      contactIntro: "رسالة من الموقع — DEAR",
      fieldRequired: "هذا الحقل مطلوب.",
      consentRequired: "يرجى الموافقة على سياسة الخصوصية.",
      orderNote: "تفاصيل الطلب",
    },
    en: {
      added: "Added to your bag.",
      viewBag: "View bag",
      chooseOption: "Please choose a set first.",
      bagTitle: "Your bag",
      emptyTitle: "Your bag is empty.",
      emptyBody: "Let's start with the occasion. Choose a gift that stays, and add your words.",
      shop: "Shop gifts",
      find: "Find a gift",
      item: "gift",
      items: "gifts",
      giftMessage: "Gift message",
      giftPlaceholder: "Write your message...",
      messageHint: "Optional — appears on the gift card.",
      remove: "Remove",
      qty: "Quantity",
      priceOnRequest: "Price on request",
      recipientTitle: "Recipient details",
      recipientName: "Recipient name",
      recipientCity: "City",
      preferredDate: "Preferred date (optional)",
      preferredTime: "Preferred time",
      timeFlexible: "Flexible",
      timeMorning: "Morning",
      timeEvening: "Evening",
      addressMode: "Address",
      addressNow: "I'll enter the address now",
      addressCoordinate: "I'd prefer to coordinate the address with the recipient",
      address: "Address",
      addressPlaceholder: "Neighbourhood, street, building, anything that helps",
      sender: "Sender name (optional)",
      notes: "Notes (optional)",
      notesPlaceholder: "Anything else about the gift or occasion",
      privacyNote: "By sending your order, you agree to the Privacy Policy.",
      privacyLink: "Privacy Policy",
      priceHidden: "The recipient never sees the price — no price or invoice is placed inside the gift.",
      causeNote: "With every gift, we send a donation through Ehsan. We confirm the donation details with you before ordering.",
      summary: "Order summary",
      summaryGifts: "Gifts",
      summaryPrice: "Price",
      summaryPriceValue: "Confirmed with you",
      summaryDelivery: "Delivery",
      summaryDeliveryValue: "Arranged with you",
      summaryTotal: "Total",
      summaryTotalValue: "Confirmed in messages",
      summaryNote: "Your order is not confirmed until you send the message and we confirm it. We never ask for payment details on this site.",
      submit: "Send order",
      submitNote: "We'll copy your message and open our contact channel to send it.",
      submitNoteWhatsapp: "We'll open WhatsApp with your message ready.",
      clear: "Clear bag",
      clearConfirm: "Clear your bag?",
      required: "This field is required.",
      invalidEmail: "Enter a valid email address.",
      formErrors: "Please check the highlighted fields.",
      readyTitle: "Your message is ready.",
      readyBody: "Copy the message and send it to us through our contact channel. We'll confirm availability, price, delivery and payment.",
      readyBodyWhatsapp: "Send the message on WhatsApp. We'll confirm availability, price, delivery and payment.",
      readyNotConfirmed: "Your order is not confirmed until you send the message and we confirm it.",
      ref: "Order reference",
      copy: "Copy message",
      copied: "Message copied.",
      copyFailed: "Couldn't copy — copy the message manually.",
      openIg: "Open Instagram",
      openWa: "Open WhatsApp",
      edit: "Edit order",
      openBlocked: "If the window didn't open, use the button below.",
      channelIg: "Instagram",
      channelWa: "WhatsApp",
      addressError: "Enter the address or choose to coordinate it with the recipient.",
      recipientNameError: "Enter the recipient's name.",
      cityError: "Enter the city.",
      filterEmpty: "No gifts match these filters right now.",
      filterClear: "Clear filters",
      finderNewBaby: "Newborn gifts are for the whole family — no need to choose her or him.",
      formSentTitle: "Your message is ready.",
      formSentBody: "Copy the message and send it to us through our contact channel and we'll come back to you.",
      formSend: "Send request",
      contactSend: "Send message",
      corporateIntro: "Corporate gifting request — DEAR",
      contactIntro: "Website message — DEAR",
      fieldRequired: "This field is required.",
      consentRequired: "Please agree to the Privacy Policy.",
      orderNote: "Order details",
    },
  }[LANG];

  const pathFor = (p) => `/${LANG}${p}`;

  /* ------------------------------------------------------------------ */
  /* Reveal + header + toast                                             */
  /* ------------------------------------------------------------------ */

  const reveal = () => {
    const els = $$(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    document.documentElement.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
  };

  const initHeader = () => {
    const header = $("[data-header]");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const ann = $("[data-announcement]");
    if (ann) {
      try {
        if (sessionStorage.getItem("dear_ann_dismissed") === "1") ann.hidden = true;
      } catch (e) {}
      const close = $("[data-announcement-close]", ann);
      close?.addEventListener("click", () => {
        ann.hidden = true;
        try {
          sessionStorage.setItem("dear_ann_dismissed", "1");
        } catch (e) {}
      });
    }

    const dialog = $("#mobile-menu");
    const openBtn = $("[data-menu-open]");
    const closeBtn = $("[data-menu-close]");
    if (dialog && openBtn && typeof dialog.showModal === "function") {
      const close = () => {
        if (dialog.open) dialog.close();
      };
      openBtn.addEventListener("click", () => {
        dialog.showModal();
        document.body.classList.add("menu-open");
        openBtn.setAttribute("aria-expanded", "true");
        closeBtn?.focus();
      });
      closeBtn?.addEventListener("click", close);
      dialog.addEventListener("click", (e) => {
        if (e.target === dialog) close();
      });
      dialog.addEventListener("close", () => {
        document.body.classList.remove("menu-open");
        openBtn.setAttribute("aria-expanded", "false");
      });
      $$("a", dialog).forEach((a) => a.addEventListener("click", close));
    }

    $$("[data-lang-link]").forEach((a) => {
      a.addEventListener("click", () => {
        try {
          localStorage.setItem("dear_lang", a.getAttribute("lang") || "ar");
        } catch (e) {}
      });
    });
  };

  let toastTimer;
  const toast = (html) => {
    const el = $("[data-toast]");
    if (!el) return;
    el.innerHTML = html;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 4200);
  };

  /* ------------------------------------------------------------------ */
  /* Bag storage & shared helpers                                        */
  /* ------------------------------------------------------------------ */

  let memoryBag = null;

  const emptyBag = () => ({
    items: [],
    recipient: { name: "", city: "", date: "", time: "flexible", addressMode: "address", address: "", sender: "", notes: "" },
    orderRef: null,
    updatedAt: Date.now(),
  });

  const readBag = () => {
    if (memoryBag) return memoryBag;
    try {
      const raw = localStorage.getItem(BAG_KEY);
      if (!raw) return emptyBag();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.items) || !parsed.items.length) return emptyBag();
      if (parsed.updatedAt && Date.now() - parsed.updatedAt > BAG_TTL) return emptyBag();
      return { ...emptyBag(), ...parsed, recipient: { ...emptyBag().recipient, ...(parsed.recipient || {}) } };
    } catch (e) {
      return memoryBag || emptyBag();
    }
  };

  const saveBag = (bag) => {
    bag.updatedAt = Date.now();
    memoryBag = bag;
    try {
      if (bag.items.length) localStorage.setItem(BAG_KEY, JSON.stringify(bag));
      else localStorage.removeItem(BAG_KEY);
    } catch (e) {}
  };

  const bagCount = (bag) => bag.items.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);

  const updateBagCount = (bag) => {
    const n = bagCount(bag);
    $$("[data-bag-count]").forEach((el) => {
      el.textContent = String(n);
      el.hidden = n === 0;
    });
  };

  const countLabel = (n) => {
    if (LANG === "en") return `${n} ${n === 1 ? STR.item : STR.items}`;
    if (n === 0) return "لا توجد هدايا";
    if (n === 1) return "هدية واحدة";
    if (n === 2) return "هديتان";
    if (n >= 3 && n <= 10) return `${n} هدايا`;
    return `${n} هدية`;
  };

  const formatDate = (iso) => {
    if (!iso) return "";
    const d = new Date(`${iso}T12:00:00`);
    if (Number.isNaN(d.getTime())) return iso;
    try {
      return new Intl.DateTimeFormat(LANG === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(d);
    } catch (e) {
      return iso;
    }
  };

  const makeOrderRef = () => {
    const parts = {};
    try {
      new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh", year: "2-digit", month: "2-digit", day: "2-digit" })
        .formatToParts(new Date())
        .forEach((p) => (parts[p.type] = p.value));
    } catch (e) {}
    const y = parts.year || String(new Date().getFullYear()).slice(-2);
    const m = parts.month || String(new Date().getMonth() + 1).padStart(2, "0");
    const d = parts.day || String(new Date().getDate()).padStart(2, "0");
    const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
    let rnd = "";
    try {
      const arr = new Uint8Array(4);
      crypto.getRandomValues(arr);
      for (let i = 0; i < 4; i++) rnd += alphabet[arr[i] % alphabet.length];
    } catch (e) {
      for (let i = 0; i < 4; i++) rnd += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return `DR-${y}${m}${d}-${rnd}`;
  };

  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  };

  const channelHref = () => (CHANNEL === "whatsapp" ? `https://wa.me/${CFG.whatsapp}` : `https://ig.me/m/${CFG.instagram}`);
  const channelHrefWithText = (text) =>
    CHANNEL === "whatsapp" ? `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}` : channelHref();
  const channelLabel = () => (CHANNEL === "whatsapp" ? (IS_AR ? STR.channelWa : STR.channelWa) : IS_AR ? STR.channelIg : STR.channelIg);

  const openChannel = (text) => {
    const url = channelHrefWithText(text);
    const win = window.open(url, "_blank", "noopener,noreferrer");
    return win;
  };

  const productImage = (product, suffix = "720") => {
    const im = product && product.images && product.images[0];
    return im ? `/assets/images/${im.src}-${suffix}.webp` : "";
  };

  const productName = (p) => (p ? p.name[LANG] || p.name.ar : "");
  const optionLabel = (p, optionId) => {
    if (!p || !optionId || !p.options) return "";
    const v = p.options.values.find((x) => x.id === optionId);
    return v ? v.label[LANG] || v.label.ar : "";
  };

  const productsForPage = () => {
    if (Array.isArray(PAGE.products)) return PAGE.products;
    if (PAGE.product) return [PAGE.product];
    return [];
  };

  const productBySlug = (slug) => productsForPage().find((p) => p.slug === slug);

  /* ------------------------------------------------------------------ */
  /* Catalogue filters                                                   */
  /* ------------------------------------------------------------------ */

  const initCatalogue = () => {
    const bar = $("[data-filters]");
    const grid = $("[data-product-grid]");
    if (!bar || !grid) return;
    const cards = $$("[data-product-card]", grid);
    const selects = $$("[data-filter]", bar);
    const countEl = $("[data-count]", bar);
    const empty = $("[data-empty]");
    const params = new URLSearchParams(location.search);

    const apply = ({ syncUrl = true } = {}) => {
      const active = {};
      selects.forEach((sel) => {
        const key = sel.dataset.filter;
        const val = sel.value;
        if (val) active[key] = val;
      });
      let visible = 0;
      cards.forEach((card) => {
        const okOcc = !active.occasion || (card.dataset.occasions || "").split(/\s+/).includes(active.occasion);
        const okRec = !active.recipient || (card.dataset.recipients || "").split(/\s+/).includes(active.recipient);
        const okFmt = !active.format || (card.dataset.formats || "").split(/\s+/).includes(active.format);
        const show = okOcc && okRec && okFmt;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (countEl) countEl.textContent = countLabel(visible);
      if (empty) empty.hidden = visible !== 0;
      if (syncUrl) {
        const next = new URLSearchParams();
        Object.entries(active).forEach(([k, v]) => next.set(k, v));
        const qs = next.toString();
        const url = qs ? `${location.pathname}?${qs}` : location.pathname;
        try {
          history.replaceState(null, "", url);
        } catch (e) {}
      }
    };

    selects.forEach((sel) => {
      const key = sel.dataset.filter;
      const value = params.get(key);
      if (value && $$("option", sel).some((o) => o.value === value)) sel.value = value;
      sel.addEventListener("change", () => apply());
    });
    $$("[data-clear-filters]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selects.forEach((sel) => (sel.value = ""));
        apply();
        const first = selects[0];
        first?.focus();
      });
    });
    window.addEventListener("popstate", () => {
      const p = new URLSearchParams(location.search);
      selects.forEach((sel) => {
        const v = p.get(sel.dataset.filter) || "";
        sel.value = $$("option", sel).some((o) => o.value === v) ? v : "";
      });
      apply({ syncUrl: false });
    });
    apply({ syncUrl: false });
  };

  /* ------------------------------------------------------------------ */
  /* Finder                                                              */
  /* ------------------------------------------------------------------ */

  const initFinder = () => {
    const form = $("[data-finder]");
    if (!form) return;
    const occasionRadios = $$('input[name="occasion"]', form);
    const fieldset = $("[data-recipient-fieldset]", form);
    const note = $("[data-finder-note]", form);
    const recipientRadios = $$('input[name="recipient"]', form);
    const sync = () => {
      const selected = occasionRadios.find((r) => r.checked);
      const isBaby = selected && selected.value === "new-baby";
      if (fieldset) {
        fieldset.disabled = !!isBaby;
        if (isBaby) recipientRadios.forEach((r) => (r.checked = false));
      }
      if (note) note.hidden = !isBaby;
    };
    occasionRadios.forEach((r) => r.addEventListener("change", sync));
    sync();
  };

  /* ------------------------------------------------------------------ */
  /* Product page: gallery, options, add to bag                          */
  /* ------------------------------------------------------------------ */

  const initProduct = () => {
    const product = PAGE.product;
    if (!product) return;
    const main = $("[data-gallery-main]");
    const thumbs = $$("[data-gallery-thumb]");
    const setMain = (src, alt) => {
      if (!main) return;
      main.src = `/assets/images/${src}-full.webp`;
      main.srcset = `/assets/images/${src}-720.webp 720w, /assets/images/${src}-full.webp 1179w`;
      if (alt) main.alt = alt;
      thumbs.forEach((t) => t.setAttribute("aria-current", t.dataset.full && t.dataset.full.includes(`${src}-full`) ? "true" : "false"));
    };
    thumbs.forEach((t) => {
      t.addEventListener("click", () => {
        const full = t.dataset.full || "";
        const name = full.split("/").pop().replace("-full.webp", "");
        setMain(name, t.dataset.alt || main?.alt || "");
      });
    });

    const optionRadios = $$('input[name="option"]', document);
    const optionError = $("[data-option-error]");
    const optionsRequired = !!(product.options && product.options.required);
    optionRadios.forEach((r) => {
      r.addEventListener("change", () => {
        if (optionError) optionError.hidden = true;
        r.closest(".option-group")?.classList.remove("has-error");
        if (r.dataset.optionImage) {
          const im = product.images.find((x) => x.src === r.dataset.optionImage);
          if (im) setMain(im.src, im.alt[LANG] || im.alt.ar);
        }
      });
    });

    const addBtn = $("[data-add-to-bag]");
    addBtn?.addEventListener("click", () => {
      let option = null;
      if (optionsRequired) {
        const checked = optionRadios.find((r) => r.checked);
        if (!checked) {
          if (optionError) {
            optionError.hidden = false;
          }
          optionError?.closest(".option-group")?.scrollIntoView({ behavior: "smooth", block: "center" });
          optionRadios[0]?.focus();
          return;
        }
        option = checked.value;
      }
      const bag = readBag();
      const existing = bag.items.find((it) => it.slug === product.slug && (it.option || null) === (option || null));
      if (existing) existing.qty = Math.min(MAX_QTY, (existing.qty || 1) + 1);
      else bag.items.push({ slug: product.slug, qty: 1, option, giftMessage: "" });
      bag.orderRef = null;
      saveBag(bag);
      updateBagCount(bag);
      toast(`${STR.added} <a href="${pathFor("/bag/")}">${STR.viewBag}</a>`);
    });
  };

  /* ------------------------------------------------------------------ */
  /* Compose forms (corporate + contact)                                 */
  /* ------------------------------------------------------------------ */

  const initComposeForms = () => {
    $$("[data-compose-form]").forEach((form) => {
      const type = form.dataset.composeForm;
      const summary = $("[data-error-summary]", form);
      const result = $("[data-form-result]", form);
      const status = $("[data-form-status]", form);
      const submitBtn = $('button[type="submit"]', form);

      const errorKey = (el) => el.id || el.name || "field";
      const clearError = (el) => {
        el.removeAttribute("aria-invalid");
        const field = el.closest(".field") || el.closest(".checkbox");
        const old = field?.querySelector(`.field-error[data-for="${errorKey(el)}"]`);
        old?.remove();
      };
      const setError = (el, msg) => {
        el.setAttribute("aria-invalid", "true");
        const field = el.closest(".field") || el.closest(".checkbox");
        if (!field) return;
        let err = field.querySelector(`.field-error[data-for="${errorKey(el)}"]`);
        if (!err) {
          err = document.createElement("p");
          err.className = "field-error";
          err.dataset.for = errorKey(el);
          err.id = `${errorKey(el)}-error`;
          field.appendChild(err);
        }
        err.textContent = msg;
        el.setAttribute("aria-describedby", err.id);
      };

      const validate = () => {
        const errors = [];
        $$("[required]", form).forEach((el) => {
          clearError(el);
          const label = el.dataset.label || el.name || "";
          if (el.type === "checkbox") {
            if (!el.checked) {
              setError(el, STR.consentRequired);
              errors.push({ el, label });
            }
            return;
          }
          if (!String(el.value || "").trim()) {
            setError(el, STR.required);
            errors.push({ el, label });
            return;
          }
          if (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())) {
            setError(el, STR.invalidEmail);
            errors.push({ el, label });
          }
          if (el.type === "number" && Number(el.value) < 1) {
            setError(el, STR.required);
            errors.push({ el, label });
          }
        });
        return errors;
      };

      $$("input, select, textarea", form).forEach((el) => {
        el.addEventListener("input", () => clearError(el));
        el.addEventListener("change", () => clearError(el));
      });

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (summary) {
          summary.hidden = true;
          summary.innerHTML = "";
        }
        if (status) {
          status.hidden = true;
          status.textContent = "";
        }
        const errors = validate();
        if (errors.length) {
          if (summary) {
            summary.innerHTML = `<strong>${esc(STR.formErrors)}</strong><ul>${errors.map((er) => `<li><a href="#${esc(er.el.id)}">${esc(er.label)}</a></li>`).join("")}</ul>`;
            summary.hidden = false;
            summary.focus();
          }
          errors[0].el.focus();
          return;
        }
        const lines = [];
        const intro = type === "corporate" ? STR.corporateIntro : STR.contactIntro;
        lines.push(intro, "");
        $$("[name]", form).forEach((el) => {
          if (el.name === "consent") return;
          const val = String(el.value || "").trim();
          if (!val) return;
          const label = el.dataset.label || el.name;
          lines.push(`${label}: ${val}`);
        });
        const message = lines.join("\n");
        if (result) {
          result.hidden = false;
          result.innerHTML = "";
          const h3 = document.createElement("h3");
          h3.textContent = STR.formSentTitle;
          h3.setAttribute("tabindex", "-1");
          const p = document.createElement("p");
          p.textContent = STR.formSentBody;
          const ta = document.createElement("textarea");
          ta.className = "form-result__message";
          ta.readOnly = true;
          ta.value = message;
          ta.setAttribute("aria-label", IS_AR ? "نص الرسالة" : "Message text");
          const actions = document.createElement("div");
          actions.className = "form-result__actions";
          const copyBtn = document.createElement("button");
          copyBtn.type = "button";
          copyBtn.className = "btn btn--primary";
          copyBtn.textContent = STR.copy;
          const openBtn = document.createElement("a");
          openBtn.className = "btn btn--ghost";
          openBtn.href = channelHrefWithText(message);
          openBtn.target = "_blank";
          openBtn.rel = "noopener noreferrer";
          openBtn.textContent = CHANNEL === "whatsapp" ? STR.openWa : STR.openIg;
          const copied = document.createElement("span");
          copied.className = "form-result__copied";
          copied.setAttribute("role", "status");
          actions.append(copyBtn, openBtn, copied);
          result.append(h3, p, ta, actions);
          result.scrollIntoView({ behavior: "smooth", block: "center" });
          h3.focus({ preventScroll: true });
          const ok = await copyText(message);
          copied.textContent = ok ? STR.copied : STR.copyFailed;
          if (CHANNEL === "instagram") openChannel(message);
          copyBtn.addEventListener("click", async () => {
            const ok2 = await copyText(message);
            copied.textContent = ok2 ? STR.copied : STR.copyFailed;
          });
        }
      });
    });
  };

  /* ------------------------------------------------------------------ */
  /* Bag page                                                            */
  /* ------------------------------------------------------------------ */

  const initBag = () => {
    const root = $("[data-bag-root]");
    if (!root) return;
    const products = productsForPage();
    if (!products.length) return;
    let bag = readBag();
    // Reconcile stale items.
    bag.items = bag.items.filter((it) => productBySlug(it.slug));
    bag.items.forEach((it) => {
      it.qty = Math.max(1, Math.min(MAX_QTY, Number(it.qty) || 1));
      it.giftMessage = String(it.giftMessage || "").slice(0, MAX_MSG);
      const p = productBySlug(it.slug);
      if (it.option && p.options && !p.options.values.some((v) => v.id === it.option)) it.option = null;
    });
    updateBagCount(bag);

    const emptyHTML = () => `<div class="bag-empty">
      <img class="bag-empty__bow" src="/assets/brand/logo-mark-bow-rose.png" alt="" aria-hidden="true" width="176" height="115">
      <h2>${esc(STR.emptyTitle)}</h2>
      <p>${esc(STR.emptyBody)}</p>
      <div class="btn-row btn-row--center">
        <a class="btn btn--primary" href="${pathFor("/gifts/")}">${esc(STR.shop)}</a>
        <a class="btn btn--ghost" href="${pathFor("/find-a-gift/")}">${esc(STR.find)}</a>
      </div>
    </div>`;

    const addressLabel = (p) => (p ? `${esc(p.name)}` : "");
    const renderItem = (it) => {
      const p = productBySlug(it.slug);
      if (!p) return "";
      const opt = optionLabel(p, it.option);
      const img = productImage(p, "720");
      return `<li class="bag-item" data-item-slug="${esc(it.slug)}" data-item-option="${esc(it.option || "")}">
        <a class="bag-item__media" href="${pathFor(`/gifts/${p.slug}/`)}" aria-label="${esc(productName(p))}">
          <img src="${img}" alt="${esc(p.images[0]?.alt?.[LANG] || p.images[0]?.alt?.ar || productName(p))}" width="720" height="900" loading="lazy" decoding="async">
        </a>
        <div class="bag-item__body">
          <div class="bag-item__top">
            <div>
              <h3 class="bag-item__name"><a href="${pathFor(`/gifts/${p.slug}/`)}">${esc(productName(p))}</a></h3>
              ${opt ? `<p class="bag-item__option">${esc(opt)}</p>` : ""}
            </div>
            <button class="bag-item__remove" type="button" data-remove aria-label="${esc(IS_AR ? `إزالة ${productName(p)}` : `Remove ${productName(p)}`)}">${esc(STR.remove)}</button>
          </div>
          <div class="bag-item__row">
            <div class="qty" role="group" aria-label="${esc(STR.qty)}">
              <button type="button" data-qty="dec" aria-label="${esc(IS_AR ? "تقليل الكمية" : "Decrease quantity")}">−</button>
              <span class="qty__value" data-qty-value>${it.qty}</span>
              <button type="button" data-qty="inc" aria-label="${esc(IS_AR ? "زيادة الكمية" : "Increase quantity")}">+</button>
            </div>
            <span class="bag-item__price">${esc(STR.priceOnRequest)}</span>
          </div>
          <div class="bag-message">
            <label for="msg-${esc(it.slug)}-${esc(it.option || "x")}">${esc(STR.giftMessage)}</label>
            <textarea id="msg-${esc(it.slug)}-${esc(it.option || "x")}" data-gift-message maxlength="${MAX_MSG}" rows="2" placeholder="${esc(STR.giftPlaceholder)}">${esc(it.giftMessage)}</textarea>
            <span class="char-count" data-char-count>${it.giftMessage.length}/${MAX_MSG}</span>
          </div>
        </div>
      </li>`;
    };

    const summaryHTML = () => {
      const n = bagCount(bag);
      return `<h2>${esc(STR.summary)}</h2>
        <div class="summary-row"><span>${esc(STR.summaryGifts)}</span><strong>${esc(countLabel(n))}</strong></div>
        <div class="summary-row"><span>${esc(STR.summaryPrice)}</span><strong>${esc(STR.summaryPriceValue)}</strong></div>
        <div class="summary-row"><span>${esc(STR.summaryDelivery)}</span><strong>${esc(STR.summaryDeliveryValue)}</strong></div>
        <div class="summary-total"><span>${esc(STR.summaryTotal)}</span><strong>${esc(STR.summaryTotalValue)}</strong></div>
        <p class="bag-summary__note">${esc(STR.summaryNote)}</p>`;
    };

    const layoutHTML = () => `<div class="bag__layout" data-bag-layout>
      <div class="bag__main">
        <div class="bag__section">
          <div class="bag__section-head">
            <h2>${esc(STR.summaryGifts)}</h2>
            <button class="bag__clear" type="button" data-clear-bag>${esc(STR.clear)}</button>
          </div>
          <ul class="bag-items" data-bag-items>${bag.items.map(renderItem).join("")}</ul>
        </div>
        <form class="bag-form" data-bag-form novalidate>
          <div class="form-error-summary" data-error-summary role="alert" tabindex="-1" hidden></div>
          <div class="bag__section">
            <h2>${esc(STR.recipientTitle)}</h2>
            <div class="form-grid">
              <div class="field">
                <label for="bag-name">${esc(STR.recipientName)} <span aria-hidden="true">*</span></label>
                <input id="bag-name" data-bag-field="name" type="text" autocomplete="off" value="${esc(bag.recipient.name || "")}" aria-required="true">
              </div>
              <div class="field">
                <label for="bag-city">${esc(STR.recipientCity)} <span aria-hidden="true">*</span></label>
                <input id="bag-city" data-bag-field="city" type="text" autocomplete="address-level2" value="${esc(bag.recipient.city || "")}" aria-required="true">
              </div>
              <div class="field">
                <label for="bag-date">${esc(STR.preferredDate)}</label>
                <input id="bag-date" data-bag-field="date" type="date" value="${esc(bag.recipient.date || "")}">
              </div>
              <div class="field">
                <label for="bag-time">${esc(STR.preferredTime)}</label>
                <select id="bag-time" data-bag-field="time">
                  <option value="flexible"${bag.recipient.time === "flexible" ? " selected" : ""}>${esc(STR.timeFlexible)}</option>
                  <option value="morning"${bag.recipient.time === "morning" ? " selected" : ""}>${esc(STR.timeMorning)}</option>
                  <option value="evening"${bag.recipient.time === "evening" ? " selected" : ""}>${esc(STR.timeEvening)}</option>
                </select>
              </div>
              <div class="field field--full">
                <span class="field-label" style="font-size:11px;font-weight:600;color:var(--ink)">${esc(STR.addressMode)}</span>
                <div class="bag-address-choice">
                  <label><input type="radio" name="addressMode" value="address"${bag.recipient.addressMode !== "coordinate" ? " checked" : ""}> ${esc(STR.addressNow)}</label>
                  <label><input type="radio" name="addressMode" value="coordinate"${bag.recipient.addressMode === "coordinate" ? " checked" : ""}> ${esc(STR.addressCoordinate)}</label>
                </div>
              </div>
              <div class="field field--full" data-address-field${bag.recipient.addressMode === "coordinate" ? " hidden" : ""}>
                <label for="bag-address">${esc(STR.address)} <span aria-hidden="true">*</span></label>
                <textarea id="bag-address" data-bag-field="address" rows="3" placeholder="${esc(STR.addressPlaceholder)}">${esc(bag.recipient.address || "")}</textarea>
              </div>
              <div class="field">
                <label for="bag-sender">${esc(STR.sender)}</label>
                <input id="bag-sender" data-bag-field="sender" type="text" autocomplete="name" value="${esc(bag.recipient.sender || "")}">
              </div>
              <div class="field">
                <label for="bag-notes">${esc(STR.notes)}</label>
                <input id="bag-notes" data-bag-field="notes" type="text" value="${esc(bag.recipient.notes || "")}" placeholder="${esc(STR.notesPlaceholder)}">
              </div>
            </div>
          </div>
          <div class="bag__section">
            <div class="bag-promise"><span aria-hidden="true">${heartSvg()}</span><span>${esc(STR.priceHidden)}</span></div>
            <p class="micro">${esc(STR.privacyNote)} <a href="${pathFor("/privacy/")}">${esc(STR.privacyLink)}</a></p>
            <div class="bag__submit-row">
              <button class="btn btn--primary" type="submit" data-bag-submit>${esc(STR.submit)} ${arrowSvg()}</button>
              <p class="form-note">${esc(CHANNEL === "whatsapp" ? STR.submitNoteWhatsapp : STR.submitNote)}</p>
            </div>
          </div>
        </form>
      </div>
      <aside class="bag__aside"><div class="bag-summary" data-bag-summary>${summaryHTML()}</div></aside>
    </div>
    <div class="bag-ready" data-bag-ready hidden></div>`;

    const heartSvg = () => `<svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>`;
    const arrowSvg = () => `<svg class="icon icon--sm arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

    const focusEl = (sel, rootEl = root) => {
      const el = $(sel, rootEl);
      if (el) el.focus({ preventScroll: false });
    };

    const syncFormFromState = () => {
      $$("[data-bag-field]", root).forEach((el) => {
        const key = el.dataset.bagField;
        if (key === "address") return;
        if (el.value !== (bag.recipient[key] || "")) el.value = bag.recipient[key] || "";
      });
    };

    const renderAll = ({ focus = null } = {}) => {
      if (!bag.items.length) {
        root.innerHTML = emptyHTML();
        updateBagCount(bag);
        return;
      }
      root.innerHTML = layoutHTML();
      const dateEl = $("#bag-date", root);
      if (dateEl) {
        const now = new Date();
        const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
        dateEl.min = iso;
      }
      updateBagCount(bag);
      if (focus) focusEl(focus);
    };

    const rerenderItems = ({ focusSel = null } = {}) => {
      const list = $("[data-bag-items]", root);
      if (!list) {
        renderAll();
        return;
      }
      if (!bag.items.length) {
        renderAll();
        return;
      }
      list.innerHTML = bag.items.map(renderItem).join("");
      const sum = $("[data-bag-summary]", root);
      if (sum) sum.innerHTML = summaryHTML();
      updateBagCount(bag);
      if (focusSel) focusEl(focusSel);
    };

    const bagForm = () => $("[data-bag-form]", root);

    const setFieldError = (el, msg) => {
      el.setAttribute("aria-invalid", "true");
      const field = el.closest(".field") || el.closest(".checkbox");
      if (!field) return;
      let err = field.querySelector(`.field-error[data-for="${el.id}"]`);
      if (!err) {
        err = document.createElement("p");
        err.className = "field-error";
        err.dataset.for = el.id;
        err.id = `${el.id}-error`;
        field.appendChild(err);
      }
      err.textContent = msg;
      el.setAttribute("aria-describedby", err.id);
    };
    const clearFieldError = (el) => {
      el.removeAttribute("aria-invalid");
      const field = el.closest(".field") || el.closest(".checkbox");
      field?.querySelector(`.field-error[data-for="${el.id}"]`)?.remove();
    };

    const validateBag = () => {
      const form = bagForm();
      if (!form) return { ok: false, errors: [] };
      const errors = [];
      const name = $("#bag-name", root);
      const city = $("#bag-city", root);
      const address = $("#bag-address", root);
      const mode = (bag.recipient.addressMode || "address") === "coordinate" ? "coordinate" : "address";
      [name, city, address].forEach((el) => el && clearFieldError(el));
      if (name && !name.value.trim()) {
        setFieldError(name, STR.recipientNameError);
        errors.push({ el: name, label: STR.recipientName });
      }
      if (city && !city.value.trim()) {
        setFieldError(city, STR.cityError);
        errors.push({ el: city, label: STR.recipientCity });
      }
      if (mode === "address" && address && !address.value.trim()) {
        setFieldError(address, STR.addressError);
        errors.push({ el: address, label: STR.address });
      }
      return { ok: !errors.length, errors };
    };

    const buildMessage = () => {
      const n = bagCount(bag);
      const lines = [];
      if (IS_AR) {
        lines.push("مرحبًا DEAR،", "");
        lines.push(`طلب جديد من الموقع — المرجع: ${bag.orderRef}`);
        lines.push("");
        lines.push("الهدايا:");
        bag.items.forEach((it, i) => {
          const p = productBySlug(it.slug);
          if (!p) return;
          const opt = optionLabel(p, it.option);
          lines.push(`${i + 1}) ${productName(p)} — الكمية: ${it.qty}${opt ? ` — ${opt}` : ""}`);
          if (it.giftMessage) lines.push(`   رسالة الهدية: «${it.giftMessage}»`);
        });
        lines.push("");
        lines.push(`المستلم: ${bag.recipient.name}`);
        lines.push(`المدينة: ${bag.recipient.city}`);
        lines.push(bag.recipient.addressMode === "coordinate" ? "العنوان: أفضّل تنسيق العنوان مع المستلم" : `العنوان: ${bag.recipient.address}`);
        if (bag.recipient.date) lines.push(`التاريخ المفضل: ${formatDate(bag.recipient.date)}`);
        const timeMap = { flexible: STR.timeFlexible, morning: STR.timeMorning, evening: STR.timeEvening };
        lines.push(`الفترة المفضلة: ${timeMap[bag.recipient.time] || STR.timeFlexible}`);
        if (bag.recipient.sender) lines.push(`المرسل: ${bag.recipient.sender}`);
        if (bag.recipient.notes) lines.push(`ملاحظات: ${bag.recipient.notes}`);
        lines.push("السعر: بانتظار التأكيد");
        lines.push("التوصيل: يُنسّق معك");
      } else {
        lines.push("Hi DEAR,", "");
        lines.push(`New website order — reference: ${bag.orderRef}`);
        lines.push("");
        lines.push("Gifts:");
        bag.items.forEach((it, i) => {
          const p = productBySlug(it.slug);
          if (!p) return;
          const opt = optionLabel(p, it.option);
          lines.push(`${i + 1}) ${productName(p)} — Qty: ${it.qty}${opt ? ` — ${opt}` : ""}`);
          if (it.giftMessage) lines.push(`   Gift message: "${it.giftMessage}"`);
        });
        lines.push("");
        lines.push(`Recipient: ${bag.recipient.name}`);
        lines.push(`City: ${bag.recipient.city}`);
        lines.push(bag.recipient.addressMode === "coordinate" ? "Address: I'd prefer to coordinate the address with the recipient" : `Address: ${bag.recipient.address}`);
        if (bag.recipient.date) lines.push(`Preferred date: ${formatDate(bag.recipient.date)}`);
        const timeMap = { flexible: STR.timeFlexible, morning: STR.timeMorning, evening: STR.timeEvening };
        lines.push(`Preferred time: ${timeMap[bag.recipient.time] || STR.timeFlexible}`);
        if (bag.recipient.sender) lines.push(`Sender: ${bag.recipient.sender}`);
        if (bag.recipient.notes) lines.push(`Notes: ${bag.recipient.notes}`);
        lines.push("Price: awaiting confirmation");
        lines.push("Delivery: arranged with you");
      }
      return lines.join("\n");
    };

    const showReady = (message) => {
      const layout = $("[data-bag-layout]", root);
      const ready = $("[data-bag-ready]", root);
      if (!layout || !ready) return;
      layout.hidden = true;
      ready.hidden = false;
      ready.innerHTML = "";
      const h2 = document.createElement("h2");
      h2.tabIndex = -1;
      h2.textContent = STR.readyTitle;
      const p = document.createElement("p");
      p.textContent = CHANNEL === "whatsapp" ? STR.readyBodyWhatsapp : STR.readyBody;
      const ref = document.createElement("p");
      ref.className = "bag-ready__ref";
      ref.textContent = `${STR.ref}: ${bag.orderRef}`;
      const ta = document.createElement("textarea");
      ta.className = "bag-ready__message";
      ta.readOnly = true;
      ta.value = message;
      ta.setAttribute("aria-label", IS_AR ? "نص رسالة الطلب" : "Order message text");
      const actions = document.createElement("div");
      actions.className = "bag-ready__actions";
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn--primary";
      copyBtn.textContent = STR.copy;
      const openBtn = document.createElement("a");
      openBtn.className = "btn btn--ghost";
      openBtn.href = channelHrefWithText(message);
      openBtn.target = "_blank";
      openBtn.rel = "noopener noreferrer";
      openBtn.textContent = CHANNEL === "whatsapp" ? STR.openWa : STR.openIg;
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "bag__clear";
      editBtn.textContent = STR.edit;
      const copied = document.createElement("p");
      copied.className = "bag-ready__copied";
      copied.setAttribute("role", "status");
      actions.append(copyBtn, openBtn, editBtn);
      ready.append(h2, p, ref, ta, actions, copied);
      const note = document.createElement("p");
      note.className = "bag-summary__note";
      note.textContent = STR.readyNotConfirmed;
      ready.append(note);
      ready.scrollIntoView({ behavior: "smooth", block: "start" });
      h2.focus({ preventScroll: true });
      copyBtn.onclick = async () => {
        const ok = await copyText(message);
        copied.textContent = ok ? STR.copied : STR.copyFailed;
      };
      editBtn.onclick = () => {
        ready.hidden = true;
        layout.hidden = false;
        focusEl("#bag-name");
      };
      return { ta, copied };
    };

    root.addEventListener("click", async (e) => {
      const btn = e.target.closest("button, a");
      if (!btn || !root.contains(btn)) return;
      if (btn.matches("[data-clear-bag]")) {
        if (!window.confirm(STR.clearConfirm)) return;
        bag = emptyBag();
        saveBag(bag);
        renderAll();
        return;
      }
      if (btn.matches("[data-remove]")) {
        const itemEl = btn.closest("[data-item-slug]");
        if (!itemEl) return;
        bag.items = bag.items.filter((it) => !(it.slug === itemEl.dataset.itemSlug && (it.option || "") === (itemEl.dataset.itemOption || "")));
        bag.orderRef = null;
        saveBag(bag);
        rerenderItems();
        if (!bag.items.length) renderAll();
        return;
      }
      if (btn.matches("[data-qty]")) {
        const itemEl = btn.closest("[data-item-slug]");
        if (!itemEl) return;
        const it = bag.items.find((x) => x.slug === itemEl.dataset.itemSlug && (x.option || "") === (itemEl.dataset.itemOption || ""));
        if (!it) return;
        const dir = btn.dataset.qty;
        it.qty = Math.max(1, Math.min(MAX_QTY, (it.qty || 1) + (dir === "inc" ? 1 : -1)));
        bag.orderRef = null;
        saveBag(bag);
        rerenderItems({ focusSel: dir === "inc" ? "[data-qty='inc']" : "[data-qty='dec']" });
        return;
      }
      if (btn.matches("[data-bag-submit]")) {
        e.preventDefault();
        const form = bagForm();
        const summary = $("[data-error-summary]", root);
        const result = validateBag();
        if (!result.ok) {
          form?.querySelectorAll(".field-error").forEach((el) => {});
          if (summary) {
            summary.innerHTML = `<strong>${esc(STR.formErrors)}</strong><ul>${result.errors.map((er) => `<li><a href="#${esc(er.el.id)}">${esc(er.label)}</a></li>`).join("")}</ul>`;
            summary.hidden = false;
            summary.focus();
          }
          result.errors[0].el.focus();
          return;
        }
        if (summary) summary.hidden = true;
        // capture current DOM values (in case of autofill / browser translation)
        $$("[data-bag-field]", root).forEach((el) => {
          if (el.dataset.bagField !== "address") bag.recipient[el.dataset.bagField] = el.value;
        });
        const addressEl = $("#bag-address", root);
        if (addressEl && bag.recipient.addressMode !== "coordinate") bag.recipient.address = addressEl.value;
        if (!bag.orderRef) bag.orderRef = makeOrderRef();
        saveBag(bag);
        const message = buildMessage();
        const { copied } = showReady(message) || {};
        try {
          const ok = await copyText(message);
          if (copied) copied.textContent = ok ? STR.copied : STR.copyFailed;
        } catch (err) {}
        openChannel(message);
        return;
      }
    });

    root.addEventListener("input", (e) => {
      const el = e.target;
      if (el.matches("[data-gift-message]")) {
        const itemEl = el.closest("[data-item-slug]");
        if (!itemEl) return;
        const it = bag.items.find((x) => x.slug === itemEl.dataset.itemSlug && (x.option || "") === (itemEl.dataset.itemOption || ""));
        if (!it) return;
        it.giftMessage = el.value.slice(0, MAX_MSG);
        const counter = el.closest(".bag-message")?.querySelector("[data-char-count]");
        if (counter) counter.textContent = `${it.giftMessage.length}/${MAX_MSG}`;
        saveBag(bag);
        return;
      }
      if (el.matches("[data-bag-field]")) {
        const key = el.dataset.bagField;
        if (key && key !== "address") bag.recipient[key] = el.value;
        if (key === "address") bag.recipient.address = el.value;
        saveBag(bag);
        clearFieldError(el);
      }
    });

    root.addEventListener("change", (e) => {
      const el = e.target;
      if (el.name === "addressMode") {
        bag.recipient.addressMode = el.value === "coordinate" ? "coordinate" : "address";
        const addressField = $("[data-address-field]", root);
        if (addressField) addressField.hidden = bag.recipient.addressMode === "coordinate";
        if (bag.recipient.addressMode === "coordinate") {
          const addressEl = $("#bag-address", root);
          if (addressEl) clearFieldError(addressEl);
        }
        saveBag(bag);
      }
    });

    root.addEventListener("submit", (e) => {
      e.preventDefault();
      $("[data-bag-submit]", root)?.click();
    });

    renderAll();
  };

  /* ------------------------------------------------------------------ */
  /* Init                                                                */
  /* ------------------------------------------------------------------ */

  const init = () => {
    reveal();
    initHeader();
    updateBagCount(readBag());
    initCatalogue();
    initFinder();
    initProduct();
    initComposeForms();
    initBag();
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

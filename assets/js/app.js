/* ==========================================================================
   سامانه پایش مصوبات — اسکریپت سایت معرفی محصول
   همهٔ مقادیر قابل تنظیم از فایل config.js خوانده می‌شوند.
   ========================================================================== */
(function () {
  'use strict';

  var DEFAULTS = {
    productName: 'سامانه پایش مصوبات و صورت‌جلسه‌ها',
    productShortName: 'سامانه پایش مصوبات',
    version: '1.3.4',
    demoVersion: '1.3.4',
    demoDownloadUrl: 'downloads/payesh-demo-1.3.4.zip',
    demoFileName: 'payesh-demo-1.3.4.zip',
    demoSizeLabel: 'حدود ۱٫۲ مگابایت',
    demoSha256: '',
    demoGuideUrl: 'guide.html',
    trialDays: 3,
    demoVideoUrl: '',
    demoVideoEmbedUrl: '',
    mainPlanLabel: 'نسخهٔ کامل — نصب روی سرور سازمان',
    priceLabel: 'توافقی',
    priceNote:
      'قیمت بر اساس ابعاد سازمان و میزان صرفه‌جویی زمانی تعیین می‌شود و پس از مذاکره به‌صورت توافقی نهایی می‌گردد.',
    paymentUrl: '',
    paymentButtonLabel: 'پرداخت و دریافت نسخهٔ اصلی',
    paymentPendingLabel: 'لینک پرداخت پس از توافق قیمت ارسال می‌شود',
    paymentPendingHint:
      'برای دریافت مشاوره و تعیین قیمت توافقی با شمارهٔ زیر تماس بگیرید؛ پس از توافق، لینک پرداخت اختصاصی برای شما ارسال می‌شود.',
    paymentHint:
      'پس از پرداخت، به صفحهٔ دریافت نسخهٔ اصلی هدایت می‌شوید؛ کلید لایسنس نیز برای شما ارسال می‌شود.',
    mainDownloadUrl: 'downloads/payesh-main-1.3.4.zip',
    mainFileName: 'payesh-main-1.3.4.zip',
    mainSizeLabel: 'حدود ۲ مگابایت',
    mainSha256: '',
    thankYouUrl: 'thank-you.html',
    downloadCode: '',
    contact: {}
  };

  var rawConfig = (typeof window !== 'undefined' && window.SITE_CONFIG) ? window.SITE_CONFIG : {};
  var cfg = {};
  Object.keys(DEFAULTS).forEach(function (k) {
    var v = rawConfig[k];
    cfg[k] = (v === undefined || v === null) ? DEFAULTS[k] : v;
  });
  cfg.contact = Object.assign({}, rawConfig.contact || {});

  var FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  function toFa(value) {
    return String(value).replace(/\d/g, function (d) { return FA_DIGITS[Number(d)]; });
  }

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function setTextAll(sel, text) {
    if (text === undefined || text === null) return;
    qsa(sel).forEach(function (el) { el.textContent = text; });
  }

  /* ---------- اطلاعات عمومی محصول ---------- */
  function applyTexts() {
    setTextAll('[data-version]', toFa(cfg.version));
    setTextAll('[data-demo-version]', toFa(cfg.demoVersion));
    setTextAll('[data-trial-days]', toFa(cfg.trialDays));
    setTextAll('[data-product-short]', cfg.productShortName);

    qsa('[data-demo-link]').forEach(function (el) {
      if (cfg.demoDownloadUrl) el.setAttribute('href', cfg.demoDownloadUrl);
      el.setAttribute('download', '');
    });
    qsa('[data-guide-link]').forEach(function (el) {
      if (cfg.demoGuideUrl) el.setAttribute('href', cfg.demoGuideUrl);
    });
    qsa('[data-thankyou-link]').forEach(function (el) {
      if (cfg.thankYouUrl) el.setAttribute('href', cfg.thankYouUrl);
    });

    setTextAll('[data-demo-size]', cfg.demoSizeLabel);
    setTextAll('[data-demo-size-short]', String(cfg.demoSizeLabel || '').replace(/^حدود\s*/, ''));
    if (cfg.demoSha256) setTextAll('[data-demo-sha]', cfg.demoSha256);
    var shaEl = qs('#demoSha');
    if (shaEl && cfg.demoSha256) shaEl.textContent = cfg.demoSha256;

    // سال جاری به تقویم شمسی
    try {
      var y = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric' })
        .format(new Date())
        .replace(/[^\u06F0-\u06F90-9]/g, '');
      if (y) setTextAll('[data-year]', y);
    } catch (e) { /* مقدار پیش‌فرض HTML باقی می‌ماند */ }
  }

  /* ---------- قیمت و پرداخت ---------- */
  function applyPricing() {
    var hasPrice = String(cfg.priceLabel || '').trim() !== '';
    qsa('[data-price-label]').forEach(function (el) {
      el.textContent = hasPrice ? cfg.priceLabel : 'به‌زودی اعلام می‌شود';
      el.classList.toggle('is-placeholder', !hasPrice);
    });
    setTextAll('[data-price-note]', String(cfg.priceNote || '').trim() || DEFAULTS.priceNote);
    setTextAll('[data-pay-label]', cfg.paymentButtonLabel);
    setTextAll('[data-plan-label]', cfg.mainPlanLabel);

    var payLink = qs('[data-pay-link]');
    var payDisabled = qs('[data-pay-disabled]');
    var payHint = qs('[data-pay-hint]');
    var hasPay = String(cfg.paymentUrl || '').trim() !== '';

    if (hasPay) {
      if (payLink) {
        payLink.setAttribute('href', cfg.paymentUrl);
        payLink.hidden = false;
      }
      if (payDisabled) payDisabled.hidden = true;
      if (payHint) payHint.textContent = cfg.paymentHint || DEFAULTS.paymentHint;
    } else {
      if (payLink) payLink.hidden = true;
      if (payDisabled) payDisabled.hidden = false;
      setTextAll('[data-pay-disabled-label]', String(cfg.paymentPendingLabel || '').trim() || DEFAULTS.paymentPendingLabel);
      if (payHint) {
        payHint.textContent = String(cfg.paymentPendingHint || '').trim() || DEFAULTS.paymentPendingHint;
      }
    }
  }

  /* ---------- راه‌های ارتباطی ---------- */
  var CONTACT_META = {
    phone: {
      label: function () {
        var name = String(cfg.contact.phoneName || '').trim();
        var num = String(cfg.contact.phone || '').trim();
        if (name && num) return name + ' · ' + toFa(num);
        if (name) return name;
        return 'تماس تلفنی';
      },
      icon: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.68 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.68A2 2 0 0 1 22 16.92z"/>',
      href: function (v) { return 'tel:' + String(v).replace(/[^\d+]/g, ''); },
      external: false
    },
    telegram: {
      label: 'تلگرام',
      icon: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>',
      href: function (v) {
        var s = String(v).trim();
        return /^https?:\/\//i.test(s) ? s : 'https://t.me/' + s.replace(/^@/, '');
      },
      external: true
    },
    whatsapp: {
      label: 'واتس‌اپ',
      icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8.5 9.5c.5 2.5 2.5 4.5 5 5l1-2-2-.7-1 1.1c-.8-.5-1.4-1.1-1.9-1.9l1.1-1-.7-2z"/>',
      href: function (v) {
        var s = String(v).trim();
        if (/^https?:\/\//i.test(s)) return s;
        return 'https://wa.me/' + s.replace(/[^\d]/g, '');
      },
      external: true
    },
    email: {
      label: 'ایمیل',
      icon: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/>',
      href: function (v) { return 'mailto:' + String(v).trim(); },
      external: false
    },
    linkedin: {
      label: 'لینکدین',
      icon: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7"/><circle cx="8" cy="7" r="0.8"/><path d="M12 17v-4a2.5 2.5 0 0 1 5 0v4"/><path d="M12 10v7"/>',
      href: function (v) {
        var s = String(v).trim();
        return /^https?:\/\//i.test(s) ? s : 'https://' + s;
      },
      external: true
    }
  };

  function applyContacts() {
    var items = [];
    Object.keys(CONTACT_META).forEach(function (key) {
      var val = String(cfg.contact[key] || '').trim();
      if (!val) return;
      var meta = CONTACT_META[key];
      var label = typeof meta.label === 'function' ? meta.label() : meta.label;
      items.push({ key: key, val: val, meta: meta, label: label });
    });

    qsa('[data-contact-list]').forEach(function (list) {
      list.innerHTML = '';
      items.forEach(function (item) {
        var a = document.createElement('a');
        a.className = 'contact-btn';
        a.href = item.meta.href(item.val);
        if (item.meta.external) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        a.setAttribute('aria-label', item.label);
        var svgNS = 'http://www.w3.org/2000/svg';
        var svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        svg.innerHTML = item.meta.icon;
        a.appendChild(svg);
        var span = document.createElement('span');
        span.textContent = item.label;
        a.appendChild(span);
        list.appendChild(a);
      });
    });

    qsa('[data-contact-empty]').forEach(function (el) {
      el.hidden = items.length > 0;
    });

    var faqPhone = String(cfg.contact.phone || '').trim();
    qsa('[data-contact-phone]').forEach(function (a) {
      if (!faqPhone) return;
      a.href = 'tel:' + faqPhone.replace(/[^\d+]/g, '');
      a.textContent = toFa(faqPhone);
    });
    var faqName = String(cfg.contact.phoneName || '').trim();
    qsa('[data-contact-name]').forEach(function (el) {
      el.textContent = faqName ? '(' + faqName + ')' : '';
      el.hidden = !faqName;
    });
  }

  /* ---------- ویدئوی آموزشی (اختیاری) ---------- */
  function applyVideo() {
    var wrap = qs('[data-video-wrap]');
    if (!wrap) return;
    var frame = qs('[data-video-frame]', wrap);
    if (!frame) return;
    if (String(cfg.demoVideoEmbedUrl || '').trim()) {
      var iframe = document.createElement('iframe');
      iframe.src = String(cfg.demoVideoEmbedUrl).trim();
      iframe.title = 'ویدئوی معرفی و آموزش سامانه پایش مصوبات';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.setAttribute('allowfullscreen', '');
      iframe.loading = 'lazy';
      frame.appendChild(iframe);
      wrap.hidden = false;
    } else if (String(cfg.demoVideoUrl || '').trim()) {
      var video = document.createElement('video');
      video.src = String(cfg.demoVideoUrl).trim();
      video.controls = true;
      video.preload = 'metadata';
      video.setAttribute('playsinline', '');
      frame.appendChild(video);
      wrap.hidden = false;
    }
  }

  /* ---------- دکمه‌های کپی ---------- */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function initCopyButtons() {
    qsa('[data-copy-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = qs(btn.getAttribute('data-copy-target'));
        if (!target) return;
        var text = (target.textContent || '').trim();
        var original = btn.textContent;
        copyText(text).then(function (ok) {
          if (!ok) return;
          btn.textContent = 'کپی شد';
          btn.classList.add('copied');
          setTimeout(function () {
            btn.textContent = original;
            btn.classList.remove('copied');
          }, 1700);
        });
      });
    });
  }

  /* ---------- منوی موبایل + سایهٔ هدر ---------- */
  function initHeader() {
    var header = qs('.site-header');
    if (!header) return;
    var toggle = qs('.nav-toggle', header);
    var nav = qs('.main-nav', header);

    function closeNav() {
      header.classList.remove('nav-open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }

    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = header.classList.toggle('nav-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      qsa('a', nav).forEach(function (a) { a.addEventListener('click', closeNav); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && header.classList.contains('nav-open')) closeNav();
      });
      document.addEventListener('click', function (e) {
        if (header.classList.contains('nav-open') && !header.contains(e.target)) closeNav();
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 1080) closeNav();
      });
    }

    function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- انیمیشن نمایش بخش‌ها ---------- */
  function initReveal() {
    var els = qsa('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- آکاردئون پرسش‌ها ---------- */
  function initFaq() {
    var items = qsa('details.faq-item');
    items.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        items.forEach(function (other) { if (other !== d) other.open = false; });
      });
    });
  }

  /* ---------- لایت‌باکس تصاویر ---------- */
  function initLightbox() {
    var box = qs('#lightbox');
    if (!box) return;
    var img = qs('img', box);
    var closeBtn = qs('.lightbox-close', box);
    var lastFocus = null;

    function open(src, alt) {
      lastFocus = document.activeElement;
      img.src = src;
      img.alt = alt || '';
      box.hidden = false;
      document.body.classList.add('no-scroll');
      if (closeBtn) closeBtn.focus();
    }
    function close() {
      box.hidden = true;
      img.src = '';
      document.body.classList.remove('no-scroll');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    qsa('[data-lightbox]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        open(btn.getAttribute('data-lightbox'), btn.getAttribute('data-lightbox-alt') || '');
      });
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !box.hidden) close();
    });
  }

  /* ---------- صفحهٔ تشکر (دریافت نسخهٔ اصلی) ---------- */
  function initThankYou() {
    var locked = qs('[data-thankyou-locked]');
    var unlocked = qs('[data-thankyou-unlocked]');
    if (!locked && !unlocked) return;

    var hasMain = String(cfg.mainDownloadUrl || '').trim() !== '';
    qsa('[data-main-link]').forEach(function (a) {
      if (hasMain) {
        a.setAttribute('href', cfg.mainDownloadUrl);
        a.hidden = false;
      } else {
        a.hidden = true;
      }
    });
    qsa('[data-main-missing]').forEach(function (el) { el.hidden = hasMain; });
    setTextAll('[data-main-filename]', cfg.mainFileName);
    setTextAll('[data-main-size]', cfg.mainSizeLabel);
    if (cfg.mainSha256) setTextAll('[data-main-sha]', cfg.mainSha256);

    if (!locked || !unlocked) return;

    var required = String(cfg.downloadCode || '').trim();
    if (!required) {
      locked.hidden = true;
      unlocked.hidden = false;
      return;
    }

    var urlCode = '';
    try { urlCode = (new URLSearchParams(window.location.search).get('code') || '').trim(); } catch (e) { urlCode = ''; }
    if (urlCode && urlCode === required) {
      locked.hidden = true;
      unlocked.hidden = false;
      return;
    }

    locked.hidden = false;
    unlocked.hidden = true;

    var form = qs('[data-code-form]');
    var input = qs('[data-code-input]');
    var error = qs('[data-code-error]');
    if (form && input) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var value = String(input.value || '').trim();
        if (value && value === required) {
          locked.hidden = true;
          unlocked.hidden = false;
          if (error) error.hidden = true;
        } else if (error) {
          error.hidden = false;
          error.textContent = 'کد دانلود معتبر نیست. لطفاً کد ارسال‌شده پس از پرداخت را دوباره بررسی کنید.';
          input.focus();
          input.select();
        }
      });
    }
  }

  /* ---------- راه‌اندازی ---------- */
  function init() {
    applyTexts();
    applyPricing();
    applyContacts();
    applyVideo();
    initCopyButtons();
    initHeader();
    initReveal();
    initFaq();
    initLightbox();
    initThankYou();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

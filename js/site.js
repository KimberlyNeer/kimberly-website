/* =====================================================================
   SITE ENGINE — builds every page from the content files.
   You shouldn't need to edit this file to update the website's words.
   ===================================================================== */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var showDrafts = SITE.showDrafts !== false;
  var CASES = (window.CASE_STUDIES || []).filter(function (c) { return showDrafts || !c.draft; });
  var ARTICLES = (window.ARTICLES || []).filter(function (a) { return showDrafts || !a.draft; })
    .sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });

  var page = document.body.getAttribute("data-page");

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Escapes text, then allows **bold**, *italic* and [text](url)
  function fmt(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\[(.+?)\]\((.+?)\)/g, function (_, t, u) {
        var safe = /^(https?:|mailto:|[\w./#?=-]+$)/i.test(u) ? u : "#";
        var ext = /^https?:/i.test(safe) ? ' target="_blank" rel="noopener"' : "";
        return '<a href="' + safe + '"' + ext + ">" + t + "</a>";
      });
  }
  function $(sel) { return document.querySelector(sel); }
  function mount(sel, html) { var el = $(sel); if (el) el.innerHTML = html; }
  function param(name) { return new URLSearchParams(window.location.search).get(name); }
  function formatDate(d) {
    if (!d) return "";
    var p = d.split("-");
    var dt = new Date(+p[0], +p[1] - 1, +(p[2] || 1));
    return dt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }
  function textOf(blocks) {
    return (blocks || []).map(function (b) {
      if (typeof b === "string") return b;
      return [b.h2, b.h3, b.quote, b.callout].concat(b.list || [], b.numbered || []).join(" ");
    }).join(" ");
  }
  function readingTime(blocks) {
    var words = textOf(blocks).split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 220)) + " min read";
  }
  function draftBadge(item) { return item.draft ? '<span class="badge badge--draft">Draft</span>' : ""; }
  function arrow() {
    return '<svg class="icon-arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function setMeta(title, description) {
    if (title) document.title = title + " — " + SITE.name;
    if (description) {
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", description);
      var og = document.querySelector('meta[property="og:description"]');
      if (og) og.setAttribute("content", description);
    }
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt && title) ogt.setAttribute("content", title + " — " + SITE.name);
  }
  function sectionHead(eyebrow, title, text) {
    return '<div class="section-head">' +
      (eyebrow ? '<p class="eyebrow">' + esc(eyebrow) + "</p>" : "") +
      (title ? '<h2 class="section-title">' + fmt(title) + "</h2>" : "") +
      (text ? '<p class="section-text">' + fmt(text) + "</p>" : "") +
      "</div>";
  }

  /* ---------- content blocks (used by case studies & articles) ---------- */
  function renderBlocks(blocks) {
    return (blocks || []).map(function (b) {
      if (typeof b === "string") return "<p>" + fmt(b) + "</p>";
      if (b.h2) return '<h2 id="' + esc(slugify(b.h2)) + '">' + fmt(b.h2) + "</h2>";
      if (b.h3) return "<h3>" + fmt(b.h3) + "</h3>";
      if (b.list) return "<ul>" + b.list.map(function (i) { return "<li>" + fmt(i) + "</li>"; }).join("") + "</ul>";
      if (b.numbered) return "<ol>" + b.numbered.map(function (i) { return "<li>" + fmt(i) + "</li>"; }).join("") + "</ol>";
      if (b.quote) return '<blockquote class="pullquote"><p>' + fmt(b.quote) + "</p>" + (b.by ? "<cite>" + esc(b.by) + "</cite>" : "") + "</blockquote>";
      if (b.callout) return '<aside class="callout"><span class="callout__label">Key insight</span><p>' + fmt(b.callout) + "</p></aside>";
      if (b.metrics) return metricsRow(b.metrics);
      if (b.image) return '<figure class="figure"><img src="' + esc(b.image) + '" alt="' + esc(b.alt || "") + '" loading="lazy">' + (b.caption ? "<figcaption>" + fmt(b.caption) + "</figcaption>" : "") + "</figure>";
      return "";
    }).join("\n");
  }
  function slugify(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }
  function metricsRow(metrics) {
    return '<div class="metrics">' + metrics.map(function (m) {
      return '<div class="metric"><span class="metric__value">' + esc(m.value) + '</span><span class="metric__label">' + esc(m.label) + "</span></div>";
    }).join("") + "</div>";
  }

  /* ---------- cards ---------- */
  function caseCard(c) {
    return '<article class="card card--case">' +
      '<a class="card__link" href="case-study.html?id=' + encodeURIComponent(c.slug) + '">' +
      '<div class="card__meta"><span>' + esc(c.industry) + "</span><span>" + esc(c.stage) + "</span>" + draftBadge(c) + "</div>" +
      '<h3 class="card__title">' + fmt(c.title) + "</h3>" +
      '<p class="card__text">' + fmt(c.summary) + "</p>" +
      '<div class="tags">' + (c.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<span class="card__more">Read case study ' + arrow() + "</span>" +
      "</a></article>";
  }
  function articleCard(a) {
    return '<article class="card card--article">' +
      '<a class="card__link" href="article.html?slug=' + encodeURIComponent(a.slug) + '">' +
      '<div class="card__meta"><span class="card__category">' + esc(a.category) + "</span><span>" + esc(formatDate(a.date)) + "</span>" + draftBadge(a) + "</div>" +
      '<h3 class="card__title">' + fmt(a.title) + "</h3>" +
      '<p class="card__text">' + fmt(a.dek) + "</p>" +
      '<span class="card__more">' + readingTime(a.body) + " " + arrow() + "</span>" +
      "</a></article>";
  }

  /* ---------- header & footer ---------- */
  function renderHeader() {
    var links = (SITE.nav || []).map(function (n) {
      var cur = n.page === page || (page === "case-study" && n.page === "work") || (page === "article" && n.page === "insights");
      return '<li><a href="' + n.href + '"' + (cur ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a></li>";
    }).join("");
    mount('[data-component="header"]',
      '<div class="container header__inner">' +
        '<a class="wordmark" href="index.html" aria-label="' + esc(SITE.name) + ' — home">' +
          '<span class="wordmark__mark" aria-hidden="true">KN</span><span class="wordmark__name">' + esc(SITE.name) + "</span></a>" +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">' +
          '<span class="visually-hidden">Menu</span><span class="nav-toggle__bar"></span><span class="nav-toggle__bar"></span></button>' +
        '<nav id="site-nav" class="nav" aria-label="Main">' +
          "<ul>" + links + "</ul>" +
          '<a class="btn btn--small btn--dark" href="contact.html"' + (page === "contact" ? ' aria-current="page"' : "") + ">Contact</a>" +
        "</nav>" +
      "</div>");

    var toggle = $(".nav-toggle"), nav = $("#site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        document.body.classList.toggle("nav-open", !open);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
          toggle.setAttribute("aria-expanded", "false");
          document.body.classList.remove("nav-open");
          toggle.focus();
        }
      });
    }
    var header = $(".site-header");
    var onScroll = function () { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function renderFooter() {
    var year = new Date().getFullYear();
    mount('[data-component="footer"]',
      '<div class="container footer__inner">' +
        '<div class="footer__brand"><a class="wordmark wordmark--light" href="index.html"><span class="wordmark__mark" aria-hidden="true">KN</span><span class="wordmark__name">' + esc(SITE.name) + "</span></a>" +
        "<p>" + fmt(SITE.footerNote) + "</p></div>" +
        '<nav class="footer__nav" aria-label="Footer"><ul>' +
          (SITE.nav || []).map(function (n) { return '<li><a href="' + n.href + '">' + esc(n.label) + "</a></li>"; }).join("") +
          '<li><a href="contact.html">Contact</a></li></ul></nav>' +
        '<div class="footer__contact">' +
          '<a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + "</a>" +
          '<a href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>' +
        "</div>" +
      "</div>" +
      '<div class="container footer__base"><p>&copy; ' + year + " " + esc(SITE.name) + "</p></div>");
  }

  /* ---------- pages ---------- */
  var pages = {};

  pages.home = function () {
    var h = SITE.home;
    mount("#hero-copy",
      '<p class="eyebrow">' + esc(h.eyebrow) + "</p>" +
      '<h1 class="display">' + fmt(h.headline) + "</h1>" +
      '<p class="lead">' + fmt(h.intro) + "</p>" +
      '<div class="btn-row">' +
        '<a class="btn btn--dark" href="' + h.primaryCta.href + '">' + esc(h.primaryCta.label) + " " + arrow() + "</a>" +
        '<a class="btn btn--ghost" href="' + h.secondaryCta.href + '">' + esc(h.secondaryCta.label) + "</a>" +
      "</div>");

    var d = h.diagnostic;
    mount("#hero-panel",
      '<div class="panel__head"><span class="panel__dot" aria-hidden="true"></span><h2 class="panel__title">' + esc(d.title) + "</h2></div>" +
      '<p class="panel__caption">' + esc(d.caption) + "</p>" +
      '<ol class="layers">' + d.layers.map(function (l, i) {
        return '<li class="layer" style="--i:' + i + '"><span class="layer__num">0' + (i + 1) + '</span><span class="layer__name">' + esc(l) + '</span><span class="layer__bar" aria-hidden="true"><span></span></span></li>';
      }).join("") + "</ol>");

    mount("#disciplines", h.disciplines.map(function (x) {
      return '<div class="discipline"><h3>' + esc(x.title) + "</h3><p>" + fmt(x.text) + "</p></div>";
    }).join(""));

    var m = h.methodIntro;
    mount("#method",
      '<div class="split">' + sectionHead(m.eyebrow, m.title, m.text) +
      '<ol class="steps">' + h.method.map(function (s) {
        return '<li class="step"><span class="step__num">' + esc(s.step) + '</span><div><h3>' + esc(s.title) + "</h3><p>" + fmt(s.text) + "</p></div></li>";
      }).join("") + "</ol></div>");

    var feat = CASES.filter(function (c) { return c.featured; }).slice(0, 3);
    if (!feat.length) feat = CASES.slice(0, 3);
    mount("#featured-work",
      '<div class="section-head section-head--row">' + sectionHead(h.workIntro.eyebrow, h.workIntro.title) +
      '<a class="text-link" href="work.html">All case studies ' + arrow() + "</a></div>" +
      '<div class="grid grid--2">' + feat.map(caseCard).join("") + "</div>");

    var a = h.audiences;
    mount("#audiences", sectionHead(a.eyebrow, a.title) +
      '<div class="grid grid--3 audiences">' + a.items.map(function (x) {
        return '<div class="audience"><h3>' + esc(x.title) + "</h3><p>" + fmt(x.text) + "</p></div>";
      }).join("") + "</div>");

    mount("#latest-insights",
      '<div class="section-head section-head--row">' + sectionHead(h.insightsIntro.eyebrow, h.insightsIntro.title) +
      '<a class="text-link" href="insights.html">All insights ' + arrow() + "</a></div>" +
      '<div class="grid grid--2">' + ARTICLES.slice(0, 2).map(articleCard).join("") + "</div>");

    renderClosing(h.closing);
  };

  function renderClosing(c) {
    c = c || SITE.home.closing;
    mount("#closing",
      '<div class="closing__inner"><h2 class="closing__title">' + fmt(c.title) + "</h2>" +
      "<p>" + fmt(c.text) + "</p>" +
      '<a class="btn btn--dark" href="' + c.cta.href + '">' + esc(c.cta.label) + " " + arrow() + "</a></div>");
  }

  pages.approach = function () {
    var a = SITE.approach;
    pageHero(a.eyebrow, a.title, a.intro);
    mount("#phases", a.phases.map(function (p) {
      return '<article class="phase">' +
        '<div class="phase__head"><span class="phase__num">' + esc(p.step) + '</span><div><h2>' + esc(p.title) + '</h2><p class="phase__summary">' + fmt(p.summary) + "</p></div></div>" +
        '<div class="phase__body"><div><h3 class="label">Questions I ask</h3><ul class="questions">' +
          p.questions.map(function (q) { return "<li>" + fmt(q) + "</li>"; }).join("") + "</ul></div>" +
        '<div><h3 class="label">What it produces</h3><ul class="outputs">' +
          p.outputs.map(function (o) { return "<li>" + fmt(o) + "</li>"; }).join("") + "</ul></div></div>" +
      "</article>";
    }).join(""));
    mount("#principles", sectionHead("Principles", a.principlesTitle) +
      '<ol class="principles">' + a.principles.map(function (p, i) {
        return '<li><span class="principles__num">0' + (i + 1) + "</span><div><h3>" + esc(p.title) + "</h3><p>" + fmt(p.text) + "</p></div></li>";
      }).join("") + "</ol>");
    mount("#engagements", sectionHead("Engagements", a.engagementsTitle) +
      '<div class="grid grid--3">' + a.engagements.map(function (e) {
        return '<div class="audience"><h3>' + esc(e.title) + "</h3><p>" + fmt(e.text) + "</p></div>";
      }).join("") + "</div>");
    renderClosing();
  };

  function pageHero(eyebrow, title, intro) {
    mount("#page-hero",
      '<p class="eyebrow">' + esc(eyebrow) + "</p>" +
      '<h1 class="page-title">' + fmt(title) + "</h1>" +
      (intro ? '<p class="lead">' + fmt(intro) + "</p>" : ""));
  }

  function filterBar(id, items, allLabel) {
    var uniq = [];
    items.forEach(function (t) { if (t && uniq.indexOf(t) < 0) uniq.push(t); });
    return '<div class="filters" role="group" aria-label="Filter" id="' + id + '">' +
      '<button type="button" class="filter" aria-pressed="true" data-filter="all">' + esc(allLabel) + "</button>" +
      uniq.map(function (t) { return '<button type="button" class="filter" aria-pressed="false" data-filter="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") +
      "</div>";
  }
  function wireFilter(barId, list, getKeys, render, target) {
    var bar = document.getElementById(barId);
    if (!bar) return;
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter");
      if (!btn) return;
      bar.querySelectorAll(".filter").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      var f = btn.getAttribute("data-filter");
      var shown = f === "all" ? list : list.filter(function (x) { return getKeys(x).indexOf(f) >= 0; });
      mount(target, shown.map(render).join(""));
    });
  }

  pages.work = function () {
    pageHero("Work", "Case studies in go-to-market strategy and execution.",
      "Each case study follows the same arc: the context, the real constraint, the strategy, the systems built and the measurable result. Client names are kept confidential.");
    var tags = [];
    CASES.forEach(function (c) { tags = tags.concat(c.tags || []); });
    mount("#work-filters", filterBar("work-filter", tags, "All work"));
    mount("#work-list", CASES.map(caseCard).join("") || '<p class="empty">Case studies coming soon.</p>');
    wireFilter("work-filter", CASES, function (c) { return c.tags || []; }, caseCard, "#work-list");
    renderClosing();
  };

  pages.insights = function () {
    pageHero("Insights", "A journal on go-to-market strategy, partnerships and building revenue systems.",
      "Short, practical essays on how I think about growth problems — written for founders, operators, executives and investors.");
    mount("#insight-filters", filterBar("insight-filter", ARTICLES.map(function (a) { return a.category; }), "All topics"));
    mount("#insight-list", ARTICLES.map(articleCard).join("") || '<p class="empty">Articles coming soon.</p>');
    wireFilter("insight-filter", ARTICLES, function (a) { return [a.category]; }, articleCard, "#insight-list");
    renderClosing();
  };

  function notFound(kind, back, backLabel) {
    mount("#detail", '<div class="container container--narrow not-found"><p class="eyebrow">Not found</p><h1 class="page-title">That ' + kind + " couldn't be found.</h1>" +
      '<a class="btn btn--dark" href="' + back + '">' + backLabel + "</a></div>");
  }
  function prevNext(list, idx, hrefFn, label) {
    var prev = list[idx - 1], next = list[idx + 1];
    if (!prev && !next) return "";
    return '<nav class="prevnext" aria-label="More ' + label + '">' +
      (prev ? '<a class="prevnext__item" href="' + hrefFn(prev) + '"><span class="label">Previous</span><span>' + fmt(prev.title) + "</span></a>" : "<span></span>") +
      (next ? '<a class="prevnext__item prevnext__item--next" href="' + hrefFn(next) + '"><span class="label">Next</span><span>' + fmt(next.title) + "</span></a>" : "") +
      "</nav>";
  }

  pages["case-study"] = function () {
    var id = param("id");
    var idx = CASES.findIndex(function (c) { return c.slug === id; });
    if (idx < 0) return notFound("case study", "work.html", "View all work");
    var c = CASES[idx];
    setMeta(c.title, c.summary);
    var facts = [["Client", c.client], ["Stage", c.stage], ["My role", c.role], ["Timeframe", c.timeframe]]
      .filter(function (f) { return f[1]; });
    mount("#detail",
      '<header class="detail-hero"><div class="container container--narrow">' +
        '<a class="back-link" href="work.html">&larr; All work</a>' +
        '<p class="eyebrow">Case study ' + draftBadge(c) + "</p>" +
        '<h1 class="page-title">' + fmt(c.title) + "</h1>" +
        '<p class="lead">' + fmt(c.summary) + "</p>" +
        '<dl class="facts">' + facts.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("") + "</dl>" +
      "</div></header>" +
      (c.metrics && c.metrics.length ? '<section class="container container--narrow" aria-label="Results">' + metricsRow(c.metrics) + "</section>" : "") +
      '<div class="container container--narrow"><div class="prose">' + renderBlocks(c.body) + "</div>" +
      prevNext(CASES, idx, function (x) { return "case-study.html?id=" + encodeURIComponent(x.slug); }, "case studies") + "</div>");
    renderClosing();
  };

  pages.article = function () {
    var slug = param("slug");
    var idx = ARTICLES.findIndex(function (a) { return a.slug === slug; });
    if (idx < 0) return notFound("article", "insights.html", "View all insights");
    var a = ARTICLES[idx];
    setMeta(a.title, a.dek);
    mount("#detail",
      '<div class="progress" aria-hidden="true"><span></span></div>' +
      '<header class="detail-hero"><div class="container container--narrow">' +
        '<a class="back-link" href="insights.html">&larr; All insights</a>' +
        '<p class="eyebrow">' + esc(a.category) + " " + draftBadge(a) + "</p>" +
        '<h1 class="page-title">' + fmt(a.title) + "</h1>" +
        '<p class="lead">' + fmt(a.dek) + "</p>" +
        '<p class="byline">' + esc(SITE.name) + " &middot; <time datetime=\"" + esc(a.date) + '">' + esc(formatDate(a.date)) + "</time> &middot; " + readingTime(a.body) + "</p>" +
      "</div></header>" +
      '<div class="container container--narrow"><div class="prose">' + renderBlocks(a.body) + "</div>" +
      prevNext(ARTICLES, idx, function (x) { return "article.html?slug=" + encodeURIComponent(x.slug); }, "articles") + "</div>");
    var bar = document.querySelector(".progress span");
    if (bar) {
      var upd = function () {
        var h = document.documentElement;
        var p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
        bar.style.transform = "scaleX(" + Math.min(1, Math.max(0, p)) + ")";
      };
      window.addEventListener("scroll", upd, { passive: true });
      upd();
    }
    renderClosing({ title: "Thinking about this in your own business?", text: "I'm glad to compare notes with founders, executives and investors.", cta: { label: "Get in touch", href: "contact.html" } });
  };

  pages.about = function () {
    var a = SITE.about;
    pageHero(a.eyebrow, a.title);
    var photo = SITE.photo
      ? '<img class="portrait__img" src="' + esc(SITE.photo) + '" alt="Portrait of ' + esc(SITE.name) + '" width="480" height="600">'
      : '<div class="portrait__placeholder" aria-hidden="true"><span>KN</span></div>';
    mount("#about-body",
      '<div class="about">' +
        '<div class="portrait">' + photo + "</div>" +
        '<div class="prose prose--about"><p class="lead">' + fmt(a.lead) + "</p>" +
          a.body.map(function (p) { return "<p>" + fmt(p) + "</p>"; }).join("") + "</div>" +
      "</div>");
    mount("#about-highlights", sectionHead("Experience", a.highlightsTitle) +
      '<div class="grid grid--4">' + a.highlights.map(function (h) {
        return '<div class="discipline"><h3>' + esc(h.label) + "</h3><p>" + fmt(h.text) + "</p></div>";
      }).join("") + "</div>");
    mount("#about-values", sectionHead("Working together", a.valuesTitle) +
      '<ul class="checklist">' + a.values.map(function (v) { return "<li>" + fmt(v) + "</li>"; }).join("") + "</ul>");
    renderClosing();
  };

  pages.contact = function () {
    var c = SITE.contact;
    pageHero(c.eyebrow, c.title, c.intro);
    var subject = encodeURIComponent("Hello from your website");
    mount("#contact-body",
      '<div class="contact">' +
        '<div class="contact__card">' +
          '<h2 class="label">Email</h2>' +
          '<a class="contact__email" href="mailto:' + esc(SITE.email) + "?subject=" + subject + '">' + esc(SITE.email) + "</a>" +
          '<div class="btn-row">' +
            '<a class="btn btn--dark" href="mailto:' + esc(SITE.email) + "?subject=" + subject + '">Send an email ' + arrow() + "</a>" +
            '<button class="btn btn--ghost" type="button" id="copy-email">Copy address</button>' +
          "</div>" +
          '<p class="copy-status" role="status" aria-live="polite"></p>' +
          '<h2 class="label">Elsewhere</h2>' +
          '<a class="text-link" href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener">Connect on LinkedIn ' + arrow() + "</a>" +
        "</div>" +
        '<div class="contact__aside"><h2 class="label">' + esc(c.helpfulTitle) + '</h2><ul class="checklist">' +
          c.helpful.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul></div>" +
      "</div>");
    var btn = document.getElementById("copy-email");
    if (btn) btn.addEventListener("click", function () {
      var status = document.querySelector(".copy-status");
      var done = function () { if (status) status.textContent = "Email address copied."; };
      if (navigator.clipboard) navigator.clipboard.writeText(SITE.email).then(done, function () { if (status) status.textContent = SITE.email; });
      else if (status) status.textContent = SITE.email;
    });
  };

  /* ---------- reveal-on-scroll (respects reduced motion) ---------- */
  function reveal() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var els = document.querySelectorAll(".reveal");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- boot ---------- */
  renderHeader();
  renderFooter();
  if (pages[page]) pages[page]();
  document.documentElement.classList.add("js-ready");
  reveal();
})();

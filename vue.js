/* Norma Access – démo "handicap visuel".
   Une boutique fictive (Sève) en deux versions : inaccessible / accessible.
   Outils : lecteur d'écran simulé (lit le vrai code de la page), zoom 200 %, vue floue.
   Le conteneur #na-vue peut porter data-images (JSON nom de fichier -> URL) ou data-base (préfixe d'URL). */
(function () {
  "use strict";
  var root = document.getElementById("na-vue");
  if (!root) return;

  var imgMap = {};
  try { imgMap = JSON.parse(root.getAttribute("data-images") || "{}"); } catch (e) { imgMap = {}; }
  var base = root.getAttribute("data-base") || "";
  function img(name) { return imgMap[name] || base + name; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* ---------- Données de la boutique ---------- */
  var PRODUCTS = [
    { id: "serum", name: "Sérum éclat vitamine C", sub: "Flacon 30 ml", price: "29,90 €", img: "IMG_2931.jpg", badge: "Best-seller",
      alt: "Flacon compte-gouttes blanc à bague dorée, posé sur un plateau en marbre blanc" },
    { id: "creme", name: "Crème hydratante à la rose", sub: "Pot 50 ml", price: "24,90 €", old: "31,00 €", img: "IMG_2964.jpg", badge: "-20 %",
      alt: "Pot de crème rose ouvert, son couvercle blanc posé à côté, sur une pierre au soleil" },
    { id: "gel", name: "Gel nettoyant douceur", sub: "Tube 150 ml", price: "14,90 €", img: "IMG_3008.jpg", badge: "Nouveau",
      alt: "Tube de soin blanc couvert de gouttes d'eau, à côté d'un verre rose" },
    { id: "huile", name: "Huile sèche nourrissante", sub: "Flacon 100 ml", price: "22,90 €", img: "IMG_3015.jpg",
      alt: "Flacon en verre ambré avec compte-gouttes noir, sur un plan de travail en marbre" }
  ];
  var NAV = ["Soins visage", "Soins corps", "Best-sellers", "Notre histoire"];

  var ICON = {
    search: '<path d="M10.5 3a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15Zm0 1.6a5.9 5.9 0 1 0 0 11.8 5.9 5.9 0 0 0 0-11.8Zm5.5 11.2 5 5-1.1 1.1-5-5 1.1-1.1Z"/>',
    user: '<path d="M12 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 1.6a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8ZM4 20.5c.6-4 3.9-6.3 8-6.3s7.4 2.3 8 6.3l-1.6.3c-.5-3.1-3-5-6.4-5s-5.9 1.9-6.4 5L4 20.5Z"/>',
    bag: '<path d="M7.5 7.5V7a4.5 4.5 0 0 1 9 0v.5H20l-1 13.5H5L4 7.5h3.5Zm1.6 0h5.8V7a2.9 2.9 0 0 0-5.8 0v.5Zm-3.4 1.6.8 10.3h11l.8-10.3H5.7Z"/>',
    menu: '<path d="M3 6h18v1.6H3V6Zm0 5.2h18v1.6H3v-1.6Zm0 5.2h18V18H3v-1.6Z"/>',
    leaf: '<path d="M20 4c-9 0-15 4-15 11 0 1.4.3 2.6.8 3.6L4 20.4l1.1 1.1 1.9-1.9c1 .5 2.2.8 3.6.8 7 0 9.4-7 9.4-16.4Zm-1.6 1.6c-.3 7.5-2.4 13.2-7.8 13.2-.9 0-1.7-.2-2.4-.5l6.3-6.3-1.1-1.1-6.3 6.3c-.3-.7-.5-1.5-.5-2.4 0-5.5 4.5-8.9 11.8-9.2Z"/>',
    flask: '<path d="M9 3h6v1.6h-1V9l5.2 9.1A2 2 0 0 1 17.5 21h-11a2 2 0 0 1-1.7-2.9L10 9V4.6H9V3Zm2.6 1.6V9.4L9.2 13.6h5.6l-2.4-4.2V4.6h-.8Z"/>',
    recycle: '<path d="m12 3 3.6 6.2-1.4.8-2.2-3.8-2.9 5-1.4-.8L12 3Zm7.3 10.4 2 3.4c.6 1-.2 2.2-1.3 2.2h-6v-1.6h5.6l-1.7-3 1.4-1Zm-14.6 0 1.4.9-1.7 3H11V19H4.9c-1.2 0-1.9-1.2-1.3-2.2l2-3.4Z"/>',
    truck: '<path d="M2 6h12v3h4l4 4.5V18h-2.1a2.5 2.5 0 0 1-4.8 0H9.9a2.5 2.5 0 0 1-4.8 0H2V6Zm1.6 1.6v8.8h1.7a2.5 2.5 0 0 1 4.4 0h2.7V7.6H3.6ZM14 10.6v5.8h1.3a2.5 2.5 0 0 1 4.4 0h.7v-2.3l-3.1-3.5H14ZM7.5 16.6a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Zm10 0a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z"/>',
    gift: '<path d="M4 8h16v4h-1v9H5v-9H4V8Zm1.6 1.6v.8h5.6v-.8H5.6Zm7.2 0v.8h5.6v-.8h-5.6ZM6.6 12v7.4h4.6V12H6.6Zm6.2 0v7.4h4.6V12h-4.6ZM8.5 3.5c1.6 0 2.8 1.1 3.5 2.3.7-1.2 1.9-2.3 3.5-2.3a2.3 2.3 0 0 1 0 4.6h-7a2.3 2.3 0 0 1 0-4.6Zm0 1.6a.7.7 0 0 0 0 1.4h2.4c-.5-.8-1.4-1.4-2.4-1.4Zm7 0c-1 0-1.9.6-2.4 1.4h2.4a.7.7 0 0 0 0-1.4Z"/>',
    lock: '<path d="M7 10V8a5 5 0 0 1 10 0v2h2v11H5V10h2Zm1.6 0h6.8V8a3.4 3.4 0 0 0-6.8 0v2ZM6.6 11.6v7.8h10.8v-7.8H6.6Z"/>',
    chat: '<path d="M4 4h16v12H9l-5 4V4Zm1.6 1.6v11l2.8-2.2h10V5.6H5.6Z"/>'
  };
  function icon(name, ok) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"' + (ok ? ' aria-hidden="true" focusable="false"' : "") + ">" + ICON[name] + "</svg>";
  }

  /* ---------- La boutique, en deux versions ---------- */
  function store(ok) {
    var h = "";
    var T = function (tag, attrs, inner) { return "<" + tag + (attrs ? " " + attrs : "") + ">" + inner + "</" + tag + ">"; };

    // Bandeau d'annonce
    h += ok
      ? '<a class="st-skip" href="#st-main">Aller au contenu</a><div class="st-announce"><p>Livraison offerte dès 39 € en point relais · Un échantillon offert à chaque commande</p></div>'
      : '<div class="st-announce"><div>Livraison offerte dès 39 € en point relais · Un échantillon offert à chaque commande</div></div>';

    // En-tête
    var navLinks = NAV.map(function (n) { return ok ? '<li><a href="#best">' + n + "</a></li>" : '<a href="#best">' + n + "</a>"; }).join("");
    h += ok ? '<header class="st-head">' : '<div class="st-head">';
    h += '<div class="st-head__in">';
    if (ok) h += '<button type="button" class="st-burger" aria-expanded="false" aria-controls="st-menu" data-burger>' + icon("menu", true) + "<span>Menu</span></button>";
    h += ok ? '<nav class="st-nav" id="st-menu" aria-label="Menu principal"><ul>' + navLinks + "</ul></nav>" : '<div class="st-nav"><div class="st-nav__list">' + navLinks + "</div></div>";
    h += ok
      ? '<a class="st-logo" href="#st-main" aria-label="Sève Paris, accueil"><span class="st-logo__name" aria-hidden="true">SÈVE</span><span class="st-logo__city" aria-hidden="true">PARIS</span></a>'
      : '<a class="st-logo" href="#"><span class="st-logo__name">SÈVE</span><span class="st-logo__city">PARIS</span></a>';
    if (ok) {
      h += '<ul class="st-tools">' +
        '<li><button type="button" class="st-ic" aria-label="Rechercher">' + icon("search", true) + "</button></li>" +
        '<li><a class="st-ic" href="#compte" aria-label="Mon compte">' + icon("user", true) + "</a></li>" +
        '<li><button type="button" class="st-ic" data-cart-btn aria-label="Panier, ' + cartLabel() + '">' + icon("bag", true) + '<span class="st-count" aria-hidden="true">' + state.cart + "</span></button></li></ul>";
    } else {
      h += '<div class="st-tools">' +
        '<button type="button" class="st-ic">' + icon("search", false) + "</button>" +
        '<a class="st-ic" href="#compte">' + icon("user", false) + "</a>" +
        '<div class="st-ic" data-action="cart">' + icon("bag", false) + '<span class="st-count">' + state.cart + "</span></div></div>";
    }
    h += "</div>" + (ok ? "</header>" : "</div>");

    h += ok ? '<main id="st-main" tabindex="-1">' : '<div class="st-main">';

    // Hero
    var heroTitle = "La routine douce pour les peaux sensibles";
    var heroText = "Trois gestes, des formules courtes et des textures qui respectent la peau, même en plein hiver.";
    if (ok) {
      h += '<section class="st-hero" aria-labelledby="st-hero-t"><img class="st-hero__img" src="' + img("banniere_hiver_FINAL_v3.jpg") + '" alt="">' +
        '<div class="st-hero__txt"><h1 id="st-hero-t">' + heroTitle + "</h1><p>" + heroText + '</p><a class="st-btn st-btn--light" href="#best">Découvrir la routine</a></div></section>';
    } else {
      h += '<div class="st-hero"><img class="st-hero__img" src="' + img("banniere_hiver_FINAL_v3.jpg") + '">' +
        '<div class="st-hero__txt"><div data-hero-text><div class="st-h1">' + heroTitle + '</div><div class="st-hero__p">' + heroText + '</div></div><a class="st-btn st-btn--light" href="#best">Cliquez ici</a></div></div>';
    }

    // Phrase d'intro
    h += ok
      ? '<section class="st-intro" aria-label="Notre promesse"><p>Des soins jusqu’à <strong>98 % d’origine naturelle</strong>, formulés et fabriqués en France, près de Grasse.</p></section>'
      : '<div class="st-intro"><div>Des soins jusqu’à <b>98 % d’origine naturelle</b>, formulés et fabriqués en France, près de Grasse.</div></div>';

    // Best-sellers
    h += ok ? '<section class="st-best" id="best" aria-labelledby="st-best-t">' : '<div class="st-best" id="best">';
    h += '<div class="st-sechead">' + (ok ? '<h2 id="st-best-t">Nos best-sellers</h2><a class="st-more" href="#best">Voir tous les produits</a>' : '<div class="st-h2">Nos best-sellers</div><a class="st-more" href="#best">Voir tout</a>') + "</div>";
    h += ok ? '<ul class="st-grid">' : '<div class="st-grid">';
    PRODUCTS.forEach(function (p) {
      var badge = p.badge ? '<span class="st-badge">' + p.badge + "</span>" : "";
      if (ok) {
        var price = p.old
          ? '<span class="st-sr">Prix soldé : </span>' + p.price + ' <s><span class="st-sr">au lieu de </span>' + p.old + "</s>"
          : p.price;
        h += '<li class="st-card"><div class="st-card__media"><img src="' + img(p.img) + '" alt="' + esc(p.alt) + '" loading="lazy">' + badge + "</div>" +
          '<h3 class="st-card__name"><a href="#best">' + p.name + "</a></h3>" +
          '<p class="st-card__sub">' + p.sub + "</p>" +
          '<p class="st-card__price">' + price + "</p>" +
          '<button type="button" class="st-add" data-add="' + p.id + '">Ajouter au panier<span class="st-sr"> : ' + p.name + "</span></button></li>";
      } else {
        h += '<div class="st-card"><div class="st-card__media"><img src="' + img(p.img) + '" loading="lazy">' + badge +
          '<div class="st-add" data-add="' + p.id + '">Ajouter au panier</div></div>' +
          '<div class="st-card__name"><a href="#best">' + p.name + "</a></div>" +
          '<div class="st-card__sub">' + p.sub + "</div>" +
          '<div class="st-card__price">' + p.price + (p.old ? " <s>" + p.old + "</s>" : "") + "</div></div>";
      }
    });
    h += ok ? "</ul></section>" : "</div></div>";

    // Univers
    if (ok) {
      h += '<section class="st-cats" aria-label="Nos univers">' +
        '<a class="st-cat" href="#best"><img src="' + img("visage-cat.jpg") + '" alt="" loading="lazy"><span class="st-cat__label">Soins visage</span></a>' +
        '<a class="st-cat" href="#best"><img src="' + img("corps-cat.jpg") + '" alt="" loading="lazy"><span class="st-cat__label">Soins corps</span></a></section>';
    } else {
      h += '<div class="st-cats">' +
        '<div class="st-cat"><a href="#best"><img src="' + img("visage-cat.jpg") + '" loading="lazy"></a><div class="st-cat__label">Soins visage</div></div>' +
        '<div class="st-cat"><a href="#best"><img src="' + img("corps-cat.jpg") + '" loading="lazy"></a><div class="st-cat__label">Soins corps</div></div></div>';
    }

    // Édito
    var edP = "Notre sérum associe une vitamine C stable à de l’aloe vera bio. Le teint paraît plus lumineux, sans tiraillements ni picotements, même sur les peaux sensibles.";
    h += ok
      ? '<section class="st-edito" aria-labelledby="st-edito-t"><div class="st-edito__media"><img src="' + img("edito_vitc.jpg") + '" alt="Demi-citron posé à côté d’un tube de soin blanc, sur un fond blanc" loading="lazy"></div>' +
        '<div class="st-edito__txt"><p class="st-kicker">Le geste éclat</p><h2 id="st-edito-t">La vitamine C, sans picotements</h2><p>' + edP + '</p><a class="st-btn" href="#best">Découvrir le sérum éclat</a></div></section>'
      : '<div class="st-edito"><div class="st-edito__media"><img src="' + img("edito_vitc.jpg") + '" loading="lazy"></div>' +
        '<div class="st-edito__txt"><div class="st-kicker">Le geste éclat</div><div class="st-h2">La vitamine C, sans picotements</div><div class="st-p">' + edP + '</div><a class="st-btn" href="#best">En savoir plus</a></div></div>';

    // Engagements
    var ENG = [["flask", "Formulés en France", "Dans notre laboratoire près de Grasse, en petites séries."], ["leaf", "98 % d’origine naturelle", "Des listes d’ingrédients courtes, sans parfum ajouté pour les soins visage."], ["recycle", "Flacons recyclables", "Verre, aluminium et recharges pour nos best-sellers."]];
    h += ok ? '<section class="st-eng" aria-labelledby="st-eng-t"><h2 id="st-eng-t">Nos engagements</h2><ul>' : '<div class="st-eng"><div class="st-h2">Nos engagements</div><div class="st-eng__list">';
    ENG.forEach(function (e) {
      h += ok
        ? "<li>" + icon(e[0], true) + "<h3>" + e[1] + "</h3><p>" + e[2] + "</p></li>"
        : '<div class="st-eng__item">' + icon(e[0], false) + '<div class="st-h3">' + e[1] + '</div><div class="st-p">' + e[2] + "</div></div>";
    });
    h += ok ? "</ul></section>" : "</div></div>";

    // Newsletter
    if (ok) {
      h += '<section class="st-news" aria-labelledby="st-news-t"><h2 id="st-news-t">-10 % sur votre première commande</h2>' +
        '<p>Recevez nos conseils de saison et nos avant-premières, une fois par mois.</p>' +
        '<form class="st-news__form" novalidate data-news><div class="st-news__field"><label for="st-email">Adresse e-mail</label>' +
        '<input id="st-email" type="email" autocomplete="email" aria-describedby="st-email-err">' +
        '<p class="st-news__err" id="st-email-err"></p></div><button type="submit" class="st-btn st-btn--light">S’inscrire</button></form>' +
        '<p class="st-news__ok" data-news-ok></p></section>';
    } else {
      h += '<div class="st-news"><div class="st-h2">-10 % sur votre première commande</div>' +
        '<div class="st-p">Recevez nos conseils de saison et nos avant-premières, une fois par mois.</div>' +
        '<div class="st-news__form"><div class="st-news__field"><input type="email" data-news-input></div><div class="st-btn st-btn--light" data-action="news">OK</div></div>' +
        '<div class="st-news__ok" data-news-ok></div></div>';
    }

    // Réassurance
    var REA = [["truck", "Livraison offerte", "dès 39 € en point relais"], ["gift", "Échantillon offert", "dans chaque commande"], ["lock", "Paiement sécurisé", "carte bancaire"], ["chat", "Une question ?", "réponse sous 24 h"]];
    h += ok ? '<section class="st-rea" aria-label="Nos services"><ul>' : '<div class="st-rea"><div class="st-rea__list">';
    REA.forEach(function (r) {
      h += ok ? "<li>" + icon(r[0], true) + "<p><strong>" + r[1] + "</strong> " + r[2] + "</p></li>"
              : '<div class="st-rea__item">' + icon(r[0], false) + "<div><b>" + r[1] + "</b> " + r[2] + "</div></div>";
    });
    h += ok ? "</ul></section>" : "</div></div>";

    h += ok ? "</main>" : "</div>";

    // Pied de page
    var COLS = [["Service client", ["Contact", "Livraison et retours", "Questions fréquentes"]], ["La marque", ["Notre histoire", "Nos engagements", "Le journal"]], ["Informations", ["Conditions générales de vente", "Mentions légales", "Accessibilité"]]];
    h += ok ? '<footer class="st-foot"><div class="st-foot__cols">' : '<div class="st-foot"><div class="st-foot__cols">';
    COLS.forEach(function (c) {
      h += ok
        ? '<div class="st-foot__col"><h2>' + c[0] + "</h2><ul>" + c[1].map(function (l) { return '<li><a href="#best">' + l + "</a></li>"; }).join("") + "</ul></div>"
        : '<div class="st-foot__col"><div class="st-foot__h">' + c[0] + "</div>" + c[1].map(function (l) { return '<a href="#best">' + l + "</a>"; }).join("") + "</div>";
    });
    h += '</div><p class="st-foot__legal">© 2026 Sève. Marque fictive : boutique de démonstration créée par Norma Access.</p>' + (ok ? "</footer>" : "</div>");

    // Messages
    h += ok ? '<div class="st-sr" role="status" data-live></div>' : "";
    h += '<div class="st-toast" data-toast' + (ok ? ' aria-hidden="true"' : "") + "></div>";
    return h;
  }
  function cartLabel() { return state.cart + (state.cart > 1 ? " articles" : " article"); }

  /* ---------- Coquille de la démo ---------- */
  var state = { ok: false, cart: 0, zoom: false, blur: false };

  root.className = "vd";
  root.innerHTML =
    '<div class="vd-bar" role="region" aria-label="Commandes de la démonstration"><div class="vd-bar__in">' +
      '<p class="vd-brand"><strong>Norma Access</strong><span>Démo · handicap visuel</span></p>' +
      '<div class="vd-seg" role="group" aria-label="Version du site">' +
        '<button type="button" data-ver="ko" aria-pressed="true">Inaccessible</button>' +
        '<button type="button" data-ver="ok" aria-pressed="false">Accessible</button></div>' +
      '<div class="vd-tools" role="group" aria-label="Simulations">' +
        '<button type="button" data-tool="reader" aria-pressed="false"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false"><path d="M3 9h4l5-4v14l-5-4H3V9Zm12.5-1.8a6.5 6.5 0 0 1 0 9.6l-1.1-1.1a5 5 0 0 0 0-7.4l1.1-1.1Zm2.6-2.6a10.2 10.2 0 0 1 0 14.8L17 18.3a8.7 8.7 0 0 0 0-12.6l1.1-1.1Z"/></svg>Écouter la page</button>' +
        '<button type="button" data-tool="zoom" aria-pressed="false">Zoom 200 %</button>' +
        '<button type="button" data-tool="blur" aria-pressed="false">Vue floue</button></div>' +
    "</div></div>" +
    '<div class="vd-stage"><div class="vd-zoom"><div class="st" data-store></div></div></div>' +
    '<div class="vd-hl" aria-hidden="true"></div>' +
    '<section class="vd-reader" aria-label="Lecteur d’écran simulé" hidden>' +
      '<div class="vd-reader__top">' +
        '<p class="vd-reader__title">Lecteur d’écran <span>simulation à partir du vrai code de la page</span></p>' +
        '<div class="vd-modes" role="group" aria-label="Façon de parcourir la page">' +
          '<button type="button" data-mode="all" aria-pressed="true">Tout lire</button>' +
          '<button type="button" data-mode="headings" aria-pressed="false">Titres</button>' +
          '<button type="button" data-mode="tab" aria-pressed="false">Touche Tab</button></div>' +
        '<div class="vd-transport">' +
          '<button type="button" data-rd="prev" aria-label="Élément précédent"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false"><path d="M15.4 5.4 9 12l6.4 6.6-1.2 1.1L6.7 12l7.5-7.7 1.2 1.1Z"/></svg></button>' +
          '<button type="button" data-rd="play" aria-label="Pause"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false" data-ico-pause><path d="M7 5h3.5v14H7V5Zm6.5 0H17v14h-3.5V5Z"/></svg><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false" data-ico-play hidden><path d="M8 5v14l11-7L8 5Z"/></svg></button>' +
          '<button type="button" data-rd="next" aria-label="Élément suivant"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false"><path d="m8.6 5.4 1.2-1.1 7.5 7.7-7.5 7.7-1.2-1.1L15 12 8.6 5.4Z"/></svg></button>' +
          '<button type="button" data-rd="close" aria-label="Fermer le lecteur"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false"><path d="m6.2 5 5.8 5.8L17.8 5 19 6.2 13.2 12l5.8 5.8-1.2 1.2-5.8-5.8L6.2 19 5 17.8l5.8-5.8L5 6.2 6.2 5Z"/></svg></button></div>' +
      "</div>" +
      '<p class="vd-reader__say" data-say></p>' +
      '<p class="vd-reader__hint" data-hint hidden></p>' +
      '<p class="vd-reader__meta" data-meta></p>' +
    "</section>";

  var stage = root.querySelector(".vd-stage");
  var zoomBox = root.querySelector(".vd-zoom");
  var stEl = root.querySelector("[data-store]");
  var hl = root.querySelector(".vd-hl");
  var panel = root.querySelector(".vd-reader");
  var sayEl = panel.querySelector("[data-say]");
  var hintEl = panel.querySelector("[data-hint]");
  var metaEl = panel.querySelector("[data-meta]");

  /* ---------- Texte du hero dessiné dans une image (version inaccessible) ---------- */
  function lines(el) {
    var tn = el.firstChild, out = [], re = /\S+/g, m;
    if (!tn || tn.nodeType !== 3) return out;
    while ((m = re.exec(tn.textContent))) {
      var rg = document.createRange();
      rg.setStart(tn, m.index); rg.setEnd(tn, m.index + m[0].length);
      var r = rg.getClientRects()[0];
      if (!r) continue;
      var last = out[out.length - 1];
      if (last && Math.abs(last.top - r.top) < r.height / 2) last.words.push(m[0]);
      else out.push({ top: r.top, left: r.left, words: [m[0]] });
    }
    return out;
  }
  function rasterizeHero() {
    var box = stEl.querySelector("[data-hero-text]");
    if (!box) return;
    var parts = [box.querySelector(".st-h1"), box.querySelector(".st-hero__p")];
    var rect = box.getBoundingClientRect();
    if (!rect.width || !parts[0] || !parts[1]) return;
    var tail = parseFloat(getComputedStyle(parts[1]).marginBottom) || 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cv = document.createElement("canvas");
    cv.width = Math.round(rect.width * dpr); cv.height = Math.round(rect.height * dpr);
    var ctx = cv.getContext("2d");
    ctx.scale(dpr, dpr); ctx.textBaseline = "alphabetic";
    parts.forEach(function (el) {
      var cs = getComputedStyle(el);
      ctx.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
      ctx.fillStyle = cs.color;
      var asc = ctx.measureText("Hg").fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8;
      lines(el).forEach(function (ln) { ctx.fillText(ln.words.join(" "), ln.left - rect.left, ln.top - rect.top + asc); });
    });
    var im = document.createElement("img");
    im.src = cv.toDataURL("image/png");
    im.className = "st-hero__textimg";
    im.style.width = rect.width + "px"; im.style.height = rect.height + "px";
    parts.forEach(function (el) { el.remove(); });
    box.style.height = rect.height + "px"; box.style.marginBottom = tail + "px";
    box.appendChild(im);
  }

  /* ---------- Rendu ---------- */
  var bar = root.querySelector(".vd-bar");
  function setBarVar() { stEl.style.setProperty("--vd-top", Math.round(bar.offsetHeight / (state.zoom ? 2 : 1)) + "px"); }
  function render() {
    stopReader(true);
    zoomBox.classList.remove("is-zoom");
    stEl.className = "st " + (state.ok ? "st--ok" : "st--ko");
    stEl.innerHTML = store(state.ok);
    if (!state.ok) rasterizeHero();
    zoomBox.classList.toggle("is-zoom", state.zoom);
    stage.classList.toggle("is-blur", state.blur);
    setBarVar();
    root.querySelectorAll("[data-ver]").forEach(function (b) { b.setAttribute("aria-pressed", String((b.getAttribute("data-ver") === "ok") === state.ok)); });
    root.querySelector('[data-tool="zoom"]').setAttribute("aria-pressed", String(state.zoom));
    root.querySelector('[data-tool="blur"]').setAttribute("aria-pressed", String(state.blur));
  }

  /* ---------- Panier, menu, newsletter ---------- */
  var toastTimer;
  function toast(msg) {
    var t = stEl.querySelector("[data-toast]");
    if (!t) return;
    t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 2600);
  }
  function addToCart(id) {
    var p = PRODUCTS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    state.cart += 1;
    stEl.querySelectorAll(".st-count").forEach(function (c) { c.textContent = state.cart; });
    var btn = stEl.querySelector("[data-cart-btn]");
    if (btn) btn.setAttribute("aria-label", "Panier, " + cartLabel());
    if (state.ok) {
      var msg = p.name + " ajouté au panier. Panier : " + cartLabel() + ".";
      var live = stEl.querySelector("[data-live]");
      live.textContent = ""; setTimeout(function () { live.textContent = msg; }, 60);
      toast(p.name + " ajouté au panier");
      if (!panel.hidden) announce(msg);
    } else {
      toast("Ajouté !");
    }
  }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

  stEl.addEventListener("click", function (e) {
    var t = e.target;
    var add = t.closest("[data-add]");
    if (add) { addToCart(add.getAttribute("data-add")); return; }
    var burger = t.closest("[data-burger]");
    if (burger) {
      var open = burger.getAttribute("aria-expanded") !== "true";
      burger.setAttribute("aria-expanded", String(open));
      stEl.querySelector(".st-nav").classList.toggle("is-open", open);
      return;
    }
    if (t.closest('[data-action="news"]')) {
      var inp = stEl.querySelector("[data-news-input]");
      var ok = validEmail(inp.value.trim());
      inp.classList.toggle("is-bad", !ok);
      stEl.querySelector("[data-news-ok]").textContent = ok ? "✓" : "";
      return;
    }
    var a = t.closest('a[href^="#"]');
    if (a) {
      e.preventDefault();
      var id = a.getAttribute("href").slice(1);
      var dest = id && stEl.querySelector("#" + id);
      if (dest) { dest.scrollIntoView({ block: "start" }); if (id === "st-main") dest.focus({ preventScroll: true }); }
    }
  });
  stEl.addEventListener("submit", function (e) {
    var f = e.target.closest("[data-news]");
    if (!f) return;
    e.preventDefault();
    var inp = f.querySelector("input"), err = f.querySelector(".st-news__err"), okMsg = stEl.querySelector("[data-news-ok]");
    var v = inp.value.trim();
    if (!validEmail(v)) {
      inp.setAttribute("aria-invalid", "true");
      err.textContent = v ? "Cette adresse e-mail n’est pas valide. Exemple : prenom@domaine.fr" : "Saisissez votre adresse e-mail pour vous inscrire.";
      okMsg.textContent = "";
      inp.focus();
    } else {
      inp.removeAttribute("aria-invalid"); err.textContent = "";
      okMsg.setAttribute("role", "status");
      okMsg.textContent = "Merci ! Votre code de bienvenue arrive par e-mail.";
      f.reset();
    }
  });

  /* ---------- Lecteur d'écran simulé ---------- */
  function clean(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
  function isHidden(el) {
    if (el.hidden || el.getAttribute("aria-hidden") === "true") return true;
    var cs = getComputedStyle(el);
    return cs.display === "none" || cs.visibility === "hidden";
  }
  function roleOf(el) {
    var r = el.getAttribute("role");
    if (r) return r;
    var t = el.tagName;
    if (t === "A") return el.hasAttribute("href") ? "link" : "";
    if (t === "BUTTON") return "button";
    if (t === "IMG") return "img";
    if (/^H[1-6]$/.test(t)) return "heading";
    if (t === "INPUT") {
      var ty = (el.getAttribute("type") || "text").toLowerCase();
      if (ty === "hidden") return "";
      if (ty === "checkbox") return "checkbox";
      if (ty === "submit" || ty === "button") return "button";
      return "textbox";
    }
    if (t === "TEXTAREA") return "textbox";
    if (t === "SELECT") return "combobox";
    if (t === "NAV") return "navigation";
    if (t === "MAIN") return "main";
    if (t === "HEADER") return el.closest("main, section, article") ? "" : "banner";
    if (t === "FOOTER") return el.closest("main, section, article") ? "" : "contentinfo";
    if (t === "UL" || t === "OL") return "list";
    if (t === "SECTION" || t === "FORM") return (el.hasAttribute("aria-label") || el.hasAttribute("aria-labelledby")) ? (t === "FORM" ? "form" : "region") : "";
    return "";
  }
  function textOf(el) {
    var out = [];
    el.childNodes.forEach(function (n) {
      if (n.nodeType === 3) { out.push(n.nodeValue); return; }
      if (n.nodeType !== 1 || isHidden(n)) return;
      var tag = n.tagName.toLowerCase();
      if (tag === "img") { var a = n.getAttribute("alt"); if (a) out.push(a); return; }
      if (tag === "svg" || tag === "script" || tag === "style") return;
      var al = n.getAttribute("aria-label");
      if (al) { out.push(al); return; }
      out.push(textOf(n));
    });
    return clean(out.join(" "));
  }
  function nameOf(el, role) {
    var al = el.getAttribute("aria-label");
    if (al) return clean(al);
    var lb = el.getAttribute("aria-labelledby");
    if (lb) return clean(lb.split(/\s+/).map(function (id) { var x = document.getElementById(id); return x ? textOf(x) : ""; }).join(" "));
    if (role === "img") { var alt = el.getAttribute("alt"); return alt === null ? null : clean(alt); }
    if (role === "textbox" || role === "checkbox" || role === "combobox") {
      if (el.labels && el.labels.length) return clean([].map.call(el.labels, textOf).join(" "));
      return clean(el.getAttribute("title") || el.getAttribute("placeholder") || "");
    }
    if (role === "link" || role === "button" || role === "heading") return textOf(el) || clean(el.getAttribute("title") || "");
    return "";
  }
  function describedBy(el) {
    var d = el.getAttribute("aria-describedby");
    if (!d) return "";
    return clean(d.split(/\s+/).map(function (id) { var x = document.getElementById(id); return x ? textOf(x) : ""; }).join(" "));
  }
  function fileName(im) {
    var s = im.getAttribute("src") || "";
    if (/^data:/.test(s)) return "";
    try { return decodeURIComponent(s.split("?")[0].split("/").pop()); } catch (e) { return s.split("/").pop(); }
  }
  var VAGUE = /^(cliquez ici|ici|en savoir plus|lire la suite|voir tout|voir|ok)$/i;
  function phrase(el, role) {
    var name = nameOf(el, role);
    if (role === "link") {
      if (!name) {
        var href = (el.getAttribute("href") || "").replace(/^#/, "");
        return { say: "lien, " + (href || "sans nom"), hint: "Lien sans nom : on n’entend que son adresse (RGAA 6.2)" };
      }
      return { say: name + ", lien", hint: VAGUE.test(name) ? "Lien pas compréhensible tout seul (RGAA 6.1)" : "" };
    }
    if (role === "button") {
      if (!name) return { say: "bouton", hint: "Bouton sans nom : impossible de savoir à quoi il sert (RGAA 7.1)" };
      var st = "";
      if (el.hasAttribute("aria-expanded")) st = el.getAttribute("aria-expanded") === "true" ? ", développé" : ", réduit";
      if (el.hasAttribute("aria-pressed")) st = el.getAttribute("aria-pressed") === "true" ? ", activé" : ", désactivé";
      return { say: name + ", bouton" + st, hint: VAGUE.test(name) ? "Bouton pas compréhensible tout seul (RGAA 7.1)" : "" };
    }
    if (role === "img") {
      if (name === null) {
        var f = fileName(el);
        return { say: "image" + (f ? ", " + f : ""), hint: "Image sans alternative textuelle (RGAA 1.1)" };
      }
      if (!name) return null; // image décorative, ignorée
      return { say: "image, " + name };
    }
    if (role === "heading") {
      var lv = el.getAttribute("aria-level") || el.tagName.slice(1);
      return { say: "titre niveau " + lv + ", " + name };
    }
    if (role === "textbox" || role === "combobox") {
      var inv = el.getAttribute("aria-invalid") === "true" ? ", invalide" : "";
      var desc = describedBy(el);
      if (!name) return { say: "zone d’édition", hint: "Champ sans étiquette : on ne sait pas quoi écrire (RGAA 11.1)" };
      return { say: name + ", zone d’édition" + inv + (desc ? ", " + desc : "") };
    }
    if (role === "checkbox") return { say: (name || "") + ", case à cocher, " + (el.checked ? "cochée" : "non cochée"), hint: name ? "" : "Case sans étiquette (RGAA 11.1)" };
    return null;
  }
  var LEAF = { link: 1, button: 1, img: 1, heading: 1, textbox: 1, combobox: 1, checkbox: 1 };
  function entryPhrase(el, role) {
    var name = nameOf(el, role) || "";
    if (role === "banner") return "bannière";
    if (role === "navigation") return "navigation" + (name ? ", " + name : "");
    if (role === "main") return "région principale";
    if (role === "contentinfo") return "informations sur le site, pied de page";
    if (role === "region") return name ? name + ", région" : "";
    if (role === "form") return name ? name + ", formulaire" : "";
    if (role === "list") {
      var n = [].filter.call(el.children, function (c) { return c.tagName === "LI" && !isHidden(c); }).length;
      return "liste, " + n + (n > 1 ? " éléments" : " élément");
    }
    return "";
  }
  function fakeClickable(el) { return el.hasAttribute("data-action") || (el.hasAttribute("data-add") && el.tagName !== "BUTTON"); }

  function collectAll(scope) {
    var items = [], buf = "", bufEl = null;
    function flush() { var t = clean(buf); if (t) items.push({ el: bufEl, say: t }); buf = ""; bufEl = null; }
    function visit(node, block) {
      node.childNodes.forEach(function (n) {
        if (n.nodeType === 3) { if (n.nodeValue.trim() && !bufEl) bufEl = block; buf += n.nodeValue; return; }
        if (n.nodeType !== 1) return;
        var tag = n.tagName.toLowerCase();
        if (tag === "svg" || tag === "script" || tag === "style" || tag === "canvas") return;
        if (isHidden(n)) return;
        if (n.hasAttribute("data-toast")) return;
        var role = roleOf(n);
        if (LEAF[role]) {
          flush();
          var p = phrase(n, role);
          if (p) { p.el = n; items.push(p); }
          return;
        }
        if (fakeClickable(n)) {
          flush();
          items.push({ el: n, say: textOf(n) || "", hint: "Élément cliquable, mais ni bouton ni lien : inutilisable au clavier et non annoncé (RGAA 7.3)" });
          return;
        }
        var entry = role ? entryPhrase(n, role) : "";
        if (entry) { flush(); items.push({ el: n, say: entry, entry: true }); visit(n, n); flush(); return; }
        var cs = getComputedStyle(n);
        var inline = cs.display === "inline" || n.classList.contains("st-sr");
        if (inline) { visit(n, block); return; }
        flush(); visit(n, n); flush();
      });
    }
    visit(scope, scope); flush();
    return items.filter(function (it) { return it.say; });
  }
  function collectHeadings(scope) {
    var hs = [].filter.call(scope.querySelectorAll("h1, h2, h3, h4, h5, h6, [role=heading]"), function (h) { return !isHidden(h) && !h.closest("[aria-hidden=true]"); });
    if (!hs.length) return [{ el: scope, say: "Aucun titre dans cette page.", hint: "Les titres ne sont pas balisés : impossible de sauter de titre en titre (RGAA 9.1)", whole: true }];
    var items = hs.map(function (h) { var p = phrase(h, "heading"); p.el = h; return p; });
    items.unshift({ el: scope, say: hs.length + " titres dans cette page.", whole: true });
    return items;
  }
  function collectTab(scope) {
    var sel = 'a[href], button:not([disabled]), input:not([type=hidden]):not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';
    var els = [].filter.call(scope.querySelectorAll(sel), function (el) {
      if (el.closest("[aria-hidden=true]")) return false;
      var cur = el;
      while (cur && cur !== scope) { if (isHidden(cur)) return false; cur = cur.parentElement; }
      return true;
    });
    var items = [];
    els.forEach(function (el) {
      var p = phrase(el, roleOf(el) || "link");
      if (p) { p.el = el; p.focus = true; items.push(p); }
    });
    var fakes = scope.querySelectorAll("[data-action], div[data-add]").length;
    items.push({ el: scope, whole: true, say: "Fin de la page. " + items.length + " éléments atteints avec la touche Tab.",
      hint: fakes ? fakes + " boutons de la page ne sont jamais atteints au clavier (dont « Ajouter au panier ») (RGAA 7.3)" : "" });
    return items;
  }

  // Voix
  var synth = window.speechSynthesis || null, voice = null;
  function pickVoice() {
    if (!synth) return;
    var vs = synth.getVoices() || [];
    voice = vs.filter(function (v) { return /^fr[-_]FR/i.test(v.lang); })[0] || vs.filter(function (v) { return /^fr/i.test(v.lang); })[0] || null;
  }
  if (synth) { pickVoice(); if ("onvoiceschanged" in synth) synth.onvoiceschanged = pickVoice; }

  var rd = { mode: "all", items: [], i: 0, playing: false, token: 0, timer: 0 };
  function speak(text, done) {
    clearTimeout(rd.timer);
    var my = ++rd.token, finished = false;
    function end() { if (finished || my !== rd.token) return; finished = true; clearTimeout(rd.timer); done(); }
    var guess = Math.max(1200, text.length * 70);
    if (synth && voice) {
      try {
        synth.cancel();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = voice.lang; u.voice = voice; u.rate = 1.05;
        u.onend = end; u.onerror = end;
        synth.speak(u);
        rd.timer = setTimeout(end, guess * 2 + 4000);
        return;
      } catch (e) { /* texte seulement */ }
    }
    rd.timer = setTimeout(end, guess);
  }
  function announce(msg) {
    // Annonce d'une zone "status" pendant que le lecteur est ouvert
    var wasPlaying = rd.playing;
    setPlaying(false);
    sayEl.textContent = msg; hintEl.hidden = true;
    speak(msg, function () { if (wasPlaying) setPlaying(true, true); });
  }
  function placeHL(el, whole) {
    if (!el || whole) { hl.classList.remove("is-on"); return; }
    var target = el, r = el.getBoundingClientRect();
    if ((r.width < 4 || r.height < 4) && el.parentElement) { target = el.parentElement; r = target.getBoundingClientRect(); }
    var top = 64, bottom = window.innerHeight - (panel.hidden ? 0 : panel.offsetHeight) - 12;
    if (r.top < top || r.bottom > bottom) {
      window.scrollBy(0, r.top - top - Math.max(0, (bottom - top - r.height) / 2));
      r = target.getBoundingClientRect();
    }
    hl.style.top = (r.top + window.scrollY - 4) + "px";
    hl.style.left = (r.left + window.scrollX - 4) + "px";
    hl.style.width = (r.width + 8) + "px";
    hl.style.height = (r.height + 8) + "px";
    hl.classList.add("is-on");
  }
  function show(i) {
    var it = rd.items[i];
    if (!it) return;
    rd.i = i;
    sayEl.textContent = it.say;
    hintEl.hidden = !it.hint; hintEl.textContent = it.hint || "";
    metaEl.textContent = (rd.mode === "headings" ? "Titres" : rd.mode === "tab" ? "Touche Tab" : "Lecture") + " · " + (i + 1) + " / " + rd.items.length + " · " +
      (synth && voice ? "Voix : " + voice.name : "Pas de voix française sur cet appareil : le texte s’affiche seulement");
    if (it.focus) { try { it.el.focus({ preventScroll: true }); } catch (e) {} }
    placeHL(it.el, it.whole);
  }
  function play(i) {
    if (i >= rd.items.length) { setPlaying(false); return; }
    show(i);
    if (!rd.playing) return;
    speak(rd.items[i].say, function () { if (rd.playing) play(rd.i + 1); });
  }
  function setPlaying(on, resume) {
    rd.playing = on;
    var b = panel.querySelector('[data-rd="play"]');
    b.setAttribute("aria-label", on ? "Pause" : "Lecture");
    b.querySelector("[data-ico-pause]").hidden = !on;
    b.querySelector("[data-ico-play]").hidden = on;
    if (!on) { rd.token++; clearTimeout(rd.timer); if (synth) try { synth.cancel(); } catch (e) {} }
    else if (resume) play(rd.i + 1);
  }
  function buildItems() {
    rd.items = rd.mode === "headings" ? collectHeadings(stEl) : rd.mode === "tab" ? collectTab(stEl) : collectAll(stEl);
  }
  function startReader(mode) {
    rd.mode = mode || rd.mode;
    panel.querySelectorAll("[data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === rd.mode)); });
    panel.hidden = false;
    document.body.classList.add("vd-reading");
    root.querySelector('[data-tool="reader"]').setAttribute("aria-pressed", "true");
    buildItems();
    rd.playing = true;
    setPlaying(true);
    play(0);
  }
  function stopReader(keepPanel) {
    setPlaying(false);
    hl.classList.remove("is-on");
    if (!keepPanel) {
      panel.hidden = true;
      document.body.classList.remove("vd-reading");
      root.querySelector('[data-tool="reader"]').setAttribute("aria-pressed", "false");
    } else if (!panel.hidden) {
      sayEl.textContent = "Version changée. Appuyez sur « Tout lire », « Titres » ou « Touche Tab » pour écouter.";
      hintEl.hidden = true; metaEl.textContent = "";
      rd.items = [];
    }
  }

  panel.addEventListener("click", function (e) {
    var m = e.target.closest("[data-mode]");
    if (m) { startReader(m.getAttribute("data-mode")); return; }
    var c = e.target.closest("[data-rd]");
    if (!c) return;
    var a = c.getAttribute("data-rd");
    if (a === "close") { stopReader(false); root.querySelector('[data-tool="reader"]').focus(); return; }
    if (!rd.items.length) { startReader(rd.mode); return; }
    if (a === "play") { if (rd.playing) setPlaying(false); else { setPlaying(true); play(rd.i >= rd.items.length - 1 ? 0 : rd.i); } return; }
    var wasPlaying = rd.playing;
    setPlaying(false);
    var next = a === "next" ? Math.min(rd.i + 1, rd.items.length - 1) : Math.max(rd.i - 1, 0);
    show(next);
    speak(rd.items[next].say, function () { if (wasPlaying) { setPlaying(true, true); } });
  });

  /* ---------- Barre de la démo ---------- */
  root.querySelector(".vd-bar").addEventListener("click", function (e) {
    var v = e.target.closest("[data-ver]");
    if (v) { var ok = v.getAttribute("data-ver") === "ok"; if (ok !== state.ok) { state.ok = ok; render(); } return; }
    var t = e.target.closest("[data-tool]");
    if (!t) return;
    var tool = t.getAttribute("data-tool");
    if (tool === "reader") { if (panel.hidden) startReader("all"); else stopReader(false); return; }
    if (tool === "zoom") { state.zoom = !state.zoom; render(); return; }
    if (tool === "blur") { state.blur = !state.blur; stage.classList.toggle("is-blur", state.blur); t.setAttribute("aria-pressed", String(state.blur)); }
  });

  var rT, lastW = window.innerWidth;
  window.addEventListener("resize", function () {
    clearTimeout(rT);
    rT = setTimeout(function () {
      setBarVar();
      var widthChanged = window.innerWidth !== lastW;
      lastW = window.innerWidth;
      // La version inaccessible a son titre dessiné dans une image : on la redessine si la largeur change (sauf pendant la lecture)
      if (widthChanged && !state.ok && panel.hidden) render();
      else if (!panel.hidden && rd.items[rd.i]) placeHL(rd.items[rd.i].el, rd.items[rd.i].whole);
    }, 250);
  });

  render();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { render(); root.classList.add("is-ready"); });
  } else {
    root.classList.add("is-ready");
  }
})();

/*
  ɛmu yɛ — Inner Weather pre-order product update
  Drop-in file for emuyestudios.github.io

  INSTALL:
  1. Upload this file to your repo root: inner-weather-preorder.js
  2. Upload the assets/inner-weather folder to your repo.
  3. Add this line before </body> in index.html:
     <script src="inner-weather-preorder.js" defer></script>

  EDIT PRICES / WHATSAPP NUMBER IN THE CONFIG BELOW.
*/

(function () {
  "use strict";

  var CONFIG = {
    whatsappNumber: "233244879370", // 0244 879 370 in international format
    imageBasePath: "assets/inner-weather/",
    sizes: ["S", "M", "L", "XL", "XXL", "3XL", "4XL"]
  };

  var PRODUCTS = [
    {
      id: "inner-weather-tee-washed-brown",
      name: "Inner Weather Oversized Tee",
      colour: "Washed Brown",
      price: 380,
      image: "tee-washed-brown-front.jpg",
      backImage: "tee-washed-brown-back.jpg",
      description: "Cream ɛmu yɛ script front and back, brown leather sleeve patch, wavy sleeve trim."
    },
    {
      id: "inner-weather-tee-black",
      name: "Inner Weather Oversized Tee",
      colour: "Black",
      price: 380,
      image: "tee-black-front.jpg",
      description: "Cream ɛmu yɛ script front and back, brown leather sleeve patch, wavy sleeve trim."
    },
    {
      id: "inner-weather-tee-cream",
      name: "Inner Weather Oversized Tee",
      colour: "Cream",
      price: 380,
      image: "tee-cream-front.jpg",
      description: "Chocolate brown ɛmu yɛ script front and back, brown leather sleeve patch, wavy sleeve trim."
    },
    {
      id: "inner-weather-shirt-black",
      name: "Inner Weather Boxy Shirt",
      colour: "Black",
      price: 480,
      image: "shirt-black-front.jpg",
      backImage: "shirt-black-back.jpg",
      description: "Cream ɛmu yɛ chest embroidery, large back script, brown leather sleeve patch."
    },
    {
      id: "inner-weather-bundle",
      name: "Inner Weather Tee + Shirt Bundle",
      colour: "Choose tee colour",
      price: 800,
      image: "bundle-lookbook.jpg",
      description: "One oversized tee plus one black boxy shirt. Save GH₵60.",
      bundle: true,
      teeColours: ["Washed Brown", "Black", "Cream"]
    }
  ];

  // Expose the data in case you want to connect it to your cart later.
  window.EMU_YE_INNER_WEATHER_PRODUCTS = PRODUCTS;

  function money(amount) {
    return "GH₵" + Number(amount).toLocaleString("en-GH");
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function injectStyles() {
    if (document.getElementById("iw-preorder-styles")) return;
    var style = document.createElement("style");
    style.id = "iw-preorder-styles";
    style.textContent = [
      ".iw-section{background:#f3ede2;color:#141210;padding:56px 18px;font-family:inherit}",
      ".iw-wrap{max-width:1180px;margin:0 auto}",
      ".iw-head{background:#141210;color:#f3e9d2;border-radius:24px;padding:34px 22px;text-align:center;margin-bottom:26px}",
      ".iw-script{width:min(430px,82vw);height:auto;display:block;margin:0 auto 10px}",
      ".iw-kicker{letter-spacing:.22em;font-size:12px;font-weight:800;color:#c9a227;text-transform:uppercase}",
      ".iw-title{font-size:clamp(30px,6vw,54px);line-height:1.05;margin:10px 0}",
      ".iw-sub{max-width:720px;margin:0 auto;color:#e8dcc4;font-size:16px;line-height:1.55}",
      ".iw-badge{display:inline-block;background:#4a2e1f;color:#f3e9d2;border:1px solid #c9a227;border-radius:999px;padding:7px 13px;font-size:12px;font-weight:900;letter-spacing:.14em;text-transform:uppercase}",
      ".iw-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px}",
      ".iw-card{background:#fffaf0;border:1px solid #e2d3b8;border-radius:22px;overflow:hidden;box-shadow:0 14px 34px rgba(20,18,16,.08);display:flex;flex-direction:column}",
      ".iw-media{position:relative;background:#f7f1e6}",
      ".iw-media img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}",
      ".iw-media .iw-badge{position:absolute;top:14px;left:14px}",
      ".iw-view{position:absolute;right:12px;bottom:12px;display:flex;gap:6px}",
      ".iw-view button{border:1px solid #c9a227;background:rgba(20,18,16,.88);color:#f3e9d2;border-radius:999px;padding:7px 11px;font-weight:800;cursor:pointer}",
      ".iw-body{padding:18px;display:flex;flex-direction:column;gap:10px;flex:1}",
      ".iw-name{font-size:21px;line-height:1.2;margin:0}",
      ".iw-colour{color:#6b4630;font-weight:800;margin:0}",
      ".iw-desc{color:#5d5145;line-height:1.5;margin:0;font-size:15px}",
      ".iw-price{font-size:28px;font-weight:950;color:#4a2e1f;margin-top:auto}",
      ".iw-controls{display:grid;grid-template-columns:1fr 86px;gap:10px}",
      ".iw-controls label{font-size:12px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:#6b4630;display:grid;gap:6px}",
      ".iw-controls select,.iw-controls input{width:100%;box-sizing:border-box;border:1px solid #d8c9ae;border-radius:12px;padding:12px;background:white;font:inherit}",
      ".iw-bundle-controls{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
      ".iw-order{border:0;border-radius:999px;background:#141210;color:#f3e9d2;padding:15px 18px;font:inherit;font-weight:950;cursor:pointer}",
      ".iw-order:hover{background:#4a2e1f}",
      ".iw-note{text-align:center;color:#6b4630;margin:22px auto 0;max-width:760px;line-height:1.55}",
      "@media(max-width:560px){.iw-section{padding:38px 12px}.iw-head{border-radius:18px}.iw-grid{grid-template-columns:1fr}.iw-controls{grid-template-columns:1fr 92px}}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function sizeOptions(selected) {
    return CONFIG.sizes.map(function (size) {
      return '<option value="' + size + '"' + (size === selected ? " selected" : "") + ">" + size + "</option>";
    }).join("");
  }

  function openWhatsApp(product, details) {
    var total = product.price * details.quantity;
    var lines = [
      "Hello ɛmu yɛ, I want to PRE-ORDER:",
      "",
      "Product: " + product.name,
      "Status: PRE-ORDER ONLY"
    ];

    if (product.bundle) {
      lines.push("Tee colour: " + details.teeColour);
      lines.push("Tee size: " + details.size);
      lines.push("Shirt colour: Black");
      lines.push("Shirt size: " + details.shirtSize);
    } else {
      lines.push("Colour: " + product.colour);
      lines.push("Size: " + details.size);
    }

    lines.push("Quantity: " + details.quantity);
    lines.push("Price: " + money(product.price));
    lines.push("Total: " + money(total));
    lines.push("");
    lines.push("Name:");
    lines.push("Location:");
    lines.push("");
    lines.push("Please confirm my pre-order.");

    var url = "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");
  }

  function productCard(product) {
    var card = el("article", "iw-card");
    card.dataset.productId = product.id;

    var media = el("div", "iw-media");
    var img = document.createElement("img");
    img.src = CONFIG.imageBasePath + product.image;
    img.alt = product.name + " — " + product.colour + " — Pre-order only";
    img.loading = "lazy";
    media.appendChild(img);
    media.appendChild(el("span", "iw-badge", "Pre-order only"));

    if (product.backImage) {
      var view = el("div", "iw-view");
      var frontBtn = el("button", "", "Front");
      var backBtn = el("button", "", "Back");
      frontBtn.type = "button";
      backBtn.type = "button";
      frontBtn.addEventListener("click", function () { img.src = CONFIG.imageBasePath + product.image; });
      backBtn.addEventListener("click", function () { img.src = CONFIG.imageBasePath + product.backImage; });
      view.appendChild(frontBtn);
      view.appendChild(backBtn);
      media.appendChild(view);
    }

    var body = el("div", "iw-body");
    body.appendChild(el("h3", "iw-name", product.name));
    body.appendChild(el("p", "iw-colour", product.colour));
    body.appendChild(el("p", "iw-desc", product.description));
    body.appendChild(el("div", "iw-price", money(product.price)));

    var controls = el("div", product.bundle ? "iw-bundle-controls" : "iw-controls");

    if (product.bundle) {
      controls.innerHTML =
        '<label>Tee colour<select class="iw-tee-colour">' +
          product.teeColours.map(function (c) { return '<option value="' + c + '">' + c + "</option>"; }).join("") +
        '</select></label>' +
        '<label>Quantity<input class="iw-qty" type="number" min="1" value="1"></label>' +
        '<label>Tee size<select class="iw-size">' + sizeOptions("L") + "</select></label>" +
        '<label>Shirt size<select class="iw-shirt-size">' + sizeOptions("L") + "</select></label>";
    } else {
      controls.innerHTML =
        '<label>Size<select class="iw-size">' + sizeOptions("L") + "</select></label>" +
        '<label>Quantity<input class="iw-qty" type="number" min="1" value="1"></label>';
    }

    body.appendChild(controls);

    var button = el("button", "iw-order", "Pre-order on WhatsApp");
    button.type = "button";
    button.addEventListener("click", function () {
      var qty = Math.max(1, parseInt(card.querySelector(".iw-qty").value, 10) || 1);
      openWhatsApp(product, {
        size: card.querySelector(".iw-size").value,
        shirtSize: product.bundle ? card.querySelector(".iw-shirt-size").value : null,
        teeColour: product.bundle ? card.querySelector(".iw-tee-colour").value : null,
        quantity: qty
      });
    });
    body.appendChild(button);

    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  function buildSection() {
    var section = el("section", "iw-section");
    section.id = "inner-weather-preorder";

    var wrap = el("div", "iw-wrap");
    var head = el("div", "iw-head");

    var script = document.createElement("img");
    script.className = "iw-script";
    script.src = CONFIG.imageBasePath + "script-gold.png";
    script.alt = "ɛmu yɛ";
    head.appendChild(script);
    head.appendChild(el("div", "iw-kicker", "Signature Drop"));
    head.appendChild(el("h2", "iw-title", "Inner Weather"));
    head.appendChild(el("span", "iw-badge", "Pre-order only"));
    head.appendChild(el("p", "iw-sub", "Pre-order only. Choose your colour and size, then send your order on WhatsApp. We will confirm your pre-order before production and delivery. Sizes S–4XL."));

    var grid = el("div", "iw-grid");
    PRODUCTS.forEach(function (product) { grid.appendChild(productCard(product)); });

    wrap.appendChild(head);
    wrap.appendChild(grid);
    wrap.appendChild(el("p", "iw-note", "Inner Weather is pre-order only and is not part of the plain-tee promo. Plain tees remain any 4 for GH₵350."));
    section.appendChild(wrap);
    return section;
  }

  function findInsertionPoint() {
    var headings = Array.prototype.slice.call(document.querySelectorAll("h1,h2,h3"));
    var preferred = ["create your own", "graphic tees", "plain tees", "how it works"];

    for (var i = 0; i < preferred.length; i++) {
      for (var j = 0; j < headings.length; j++) {
        if (headings[j].textContent.trim().toLowerCase().indexOf(preferred[i]) !== -1) {
          return headings[j].closest("section") || headings[j];
        }
      }
    }

    return document.querySelector("main") || document.body;
  }

  function init() {
    if (document.getElementById("inner-weather-preorder")) return;
    injectStyles();
    var section = buildSection();
    var target = findInsertionPoint();

    if (target === document.body || target.tagName === "MAIN") {
      target.insertBefore(section, target.firstChild);
    } else {
      target.parentNode.insertBefore(section, target);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

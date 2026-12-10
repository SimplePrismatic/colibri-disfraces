const DEFAULT_DATA = {
  texts: {
    brandTitle: "Colibrí Disfraces",
    brandSub: "Tienda de Disfraces",
    navTienda: "Tienda",
    navNosotros: "Sobre Nosotros",
    navGuia: "Guía de Tallas y Cuidados",
    heroTag: "✨ Disfraces por Unidades",
    heroTitle: "Encuentra disfraces únicos y llenos de color para cada ocasión",
    heroSubtitle: "Catálogo de disfraces por unidad listos para comprar en tallas variadas para fiestas, celebraciones, eventos y actividades temáticas.",
    heroCtaPrimary: "Explorar Catálogo",
    heroCtaSecondary: "Ver Guía de Tallas",
    heroBadge1: "✨ Variedad de estilos",
    heroBadge2: "📦 Compra por unidades",
    heroBadge3: "🎉 Listos para tu evento",
    heroArtCaption: "Selecciona talla y cantidad de unidades para armar tu compra en la tienda.",
    catalogTitle: "Catálogo por Categorías",
    catalogSubtitle: "Filtra por categoría o busca por nombre, personaje o accesorio.",
    aboutTag: "🌟 Quiénes Somos",
    aboutTitle: "Sobre Colibrí Disfraces",
    aboutLead: "Somos una tienda dedicada a la venta de disfraces y accesorios temáticos por unidad, seleccionando modelos variados para distintas celebraciones y eventos.",
    aboutBody: "<p>En Colibrí Disfraces reunimos un catálogo variado de disfraces por unidad —desde personajes de fantasía y animales hasta opciones infantiles, de época y accesorios— para que encuentres fácilmente lo que buscas para tu próxima ocasión.</p><p>Puedes revisar las tallas disponibles, elegir la cantidad de unidades que necesites y simular o armar tu pedido de manera directa desde la tienda.</p>",
    aboutPillar1Title: "🎭 Variedad de Modelos",
    aboutPillar1: "Opciones de fantasía, animales, época, infantil y accesorios para distintas celebraciones.",
    aboutPillar2Title: "📦 Compra por Unidades",
    aboutPillar2: "Elige la talla y la cantidad exacta de piezas que necesitas, ya sea para una persona o un grupo.",
    aboutPillar3Title: "📍 Atención y Pedidos",
    aboutContact: "Atención de lunes a sábado para consultas, disponibilidad por talla y coordinación de entregas.",
    guideTag: "📏 Ayuda al Comprador",
    guideTitle: "Guía de Tallas y Cuidados de Prendas",
    guideSubtitle: "Revisa las medidas referenciales y los cuidados básicos antes de elegir tus unidades.",
    guideTableTitle: "Tabla de Medidas Referenciales",
    guideTip1Title: "🧺 Lavado Delicado",
    guideTip1Desc: "Lavar a mano con agua fría y jabón neutro. Evitar secadora en piezas con tul, apliques o detalles delicados.",
    guideTip2Title: "🪄 Planchado Suave",
    guideTip2Desc: "Para quitar arrugas en capas, trajes o vestidos, utiliza vapor suave a distancia sin apoyar la plancha directamente.",
    guideTip3Title: "📦 Pedidos por Unidades",
    guideTip3Desc: "Puedes combinar distintas tallas y modelos en un mismo carrito para compras individuales o grupales.",
    footerDesc: "Tienda de disfraces y vestuario temático por unidad para fiestas, celebraciones, eventos y actividades especiales.",
    footerContactTitle: "Contacto y Atención",
    footerPhone: "📞 WhatsApp / Teléfono: +56 9 1234 5678",
    footerEmail: "✉️ Correo: contacto@colibridisfraces.cl",
    footerHours: "🕒 Horario: Lunes a Sábado, 10:00 – 19:00 hrs",
    footerLocation: "📍 Envíos y entrega coordinada",
    footerCopy: "© 2026 Colibrí Disfraces. Todos los derechos reservados."
  },
  products: [
    {
      id: "prod-1",
      name: "Hada del Bosque Lavanda",
      category: "Fantasía y Héroes",
      price: 18990,
      sizes: ["Infantil", "Juvenil", "S", "M"],
      desc: "Vestido con capas de tul suave y alas ligeras para fiestas temáticas o presentaciones.",
      image: "🧚‍♀️"
    },
    {
      id: "prod-2",
      name: "Zorrito del Sur",
      category: "Animales y Bosque",
      price: 16990,
      sizes: ["Infantil", "Juvenil", "S"],
      desc: "Traje completo suave en tono melocotón con capucha y cola.",
      image: "🦊"
    },
    {
      id: "prod-3",
      name: "Capa Real con Corona",
      category: "Época y Clásicos",
      price: 14990,
      sizes: ["Juvenil", "S", "M", "L"],
      desc: "Capa con caída fluida y detalle real, ideal para celebraciones y obras.",
      image: "👑"
    },
    {
      id: "prod-4",
      name: "Colibrí Tornasol",
      category: "Animales y Bosque",
      price: 17990,
      sizes: ["Infantil", "Juvenil", "S", "M"],
      desc: "Traje ligero en tonos menta y lavanda con mangas amplias tipo alas.",
      image: "🐦"
    },
    {
      id: "prod-5",
      name: "Astronauta Espacial",
      category: "Infantil",
      price: 16500,
      sizes: ["Infantil", "Juvenil"],
      desc: "Disfraz infantil cómodo con detalles espaciales para cumpleaños y actos.",
      image: "🚀"
    },
    {
      id: "prod-6",
      name: "Set Alas de Mariposa",
      category: "Accesorios",
      price: 8990,
      sizes: ["Única"],
      desc: "Alas livianas con tirantes elásticos para complementar cualquier disfraz.",
      image: "🦋"
    }
  ]
};

const STORAGE_KEY = "colibri_disfraces_venta_v1";
const THEME_KEY = "colibri_disfraces_theme";

let appState = loadState();
let activeCategory = "Todos";
let searchQuery = "";
let editMode = false;
let cart = [];

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        texts: { ...DEFAULT_DATA.texts, ...(parsed.texts || {}) },
        products: parsed.products || structuredClone(DEFAULT_DATA.products)
      };
    }
  } catch (e) {
    console.warn("No se pudo leer localStorage:", e);
  }
  return structuredClone(DEFAULT_DATA);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    alert("La imagen es muy pesada para guardarse localmente. Intenta con una imagen más ligera o usa una URL.");
  }
}

function formatCLP(num) {
  return "$" + Number(num || 0).toLocaleString("es-CL");
}

/* Inicialización */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  registerGlobalEditableElements();
  applySavedTexts();
  renderCategories();
  renderProducts();
  renderCart();
  bindEvents();
});

/* Tema Claro / Oscuro */
function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.getElementById("themeIcon").textContent = savedTheme === "dark" ? "☀️" : "🌙";
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  document.getElementById("themeIcon").textContent = next === "dark" ? "☀️" : "🌙";
}

/* Navegación por pestañas */
function switchTab(tabName) {
  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Detección automática de todos los textos editables de la página */
function registerGlobalEditableElements() {
  const selectors = [
    ".brand-title", ".brand-sub", ".nav-tab",
    ".hero .pill-tag", ".hero h1", ".hero p", ".hero-cta a", ".hero-cta button", ".mini-badge",
    ".catalog-section h2", ".catalog-section .section-header p",
    ".about-card .pill-tag", ".about-card h2", ".about-card .lead-text", ".about-paragraphs",
    ".info-tile h3", ".info-tile p",
    "#tab-guia .pill-tag", "#tab-guia h2", "#tab-guia .section-header p",
    ".guide-card h3", ".size-table th", ".size-table td",
    ".tip-box h4", ".tip-box p",
    ".footer p, .footer h4, .footer li"
  ];

  let autoIdx = 0;
  document.querySelectorAll(selectors.join(", ")).forEach(el => {
    if (el.closest(".about-paragraphs") && !el.classList.contains("about-paragraphs")) return;

    el.classList.add("editable-text");
    if (!el.dataset.field) {
      el.dataset.field = `autoText_${autoIdx++}`;
    }
  });
}

function applySavedTexts() {
  document.querySelectorAll(".editable-text").forEach(el => {
    const field = el.dataset.field;
    if (appState.texts[field] !== undefined) {
      if (field === "aboutBody") {
        el.innerHTML = appState.texts[field];
      } else {
        el.textContent = appState.texts[field];
      }
    }
  });
}

function toggleEditMode() {
  editMode = !editMode;
  document.body.classList.toggle("editing-active", editMode);
  document.getElementById("editModeBtn").classList.toggle("active", editMode);
  document.getElementById("editBtnLabel").textContent = editMode ? "Salir de Edición" : "Editar Página";
  document.getElementById("editorToolbar").classList.toggle("hidden", !editMode);

  document.querySelectorAll(".editable-text").forEach(el => {
    el.contentEditable = editMode ? "true" : "false";
  });

  renderProducts();
}

/* Categorías y Catálogo */
function renderCategories() {
  const container = document.getElementById("categoryFilters");
  const categories = ["Todos", ...new Set(appState.products.map(p => p.category))];
  if (!categories.includes(activeCategory)) activeCategory = "Todos";

  container.innerHTML = categories.map(cat => `
    <button class="cat-pill ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">
      ${cat}
    </button>
  `).join("");
}

function isImageUrl(str) {
  if (!str) return false;
  return str.startsWith("http://") || str.startsWith("https://") || str.startsWith("data:image");
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const filtered = appState.products.filter(p => {
    const matchCat = activeCategory === "Todos" || p.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchText = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="muted">No encontramos disfraces que coincidan con tu búsqueda.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(prod => {
    const mediaHtml = isImageUrl(prod.image)
      ? `<img src="${prod.image}" alt="${prod.name}" />`
      : `<span class="product-emoji">${prod.image || "🎭"}</span>`;

    const sizeOptions = prod.sizes.map(s => `<option value="${s}">${s}</option>`).join("");

    return `
      <article class="product-card" data-id="${prod.id}">
        <div class="product-media">
          <span class="product-cat-badge">${prod.category}</span>
          ${editMode ? `<button class="card-edit-btn" data-edit-prod="${prod.id}">✏️ Editar Disfraz</button>` : ""}
          ${mediaHtml}
        </div>
        <div class="product-body">
          <h3 class="product-title ${editMode ? "editable-card-text" : ""}" ${editMode ? 'contenteditable="true"' : ""} data-prod-field="name">${prod.name}</h3>
          <p class="product-desc ${editMode ? "editable-card-text" : ""}" ${editMode ? 'contenteditable="true"' : ""} data-prod-field="desc">${prod.desc}</p>
          <div class="product-price">${formatCLP(prod.price)} <small class="muted" style="font-size:0.75rem">/ unid.</small></div>

          <div class="purchase-controls">
            <div class="control-row">
              <select class="size-select" aria-label="Seleccionar talla">
                ${sizeOptions}
              </select>
              <div class="qty-stepper">
                <button type="button" class="qty-dec" aria-label="Disminuir unidades">−</button>
                <span class="qty-val">1</span>
                <button type="button" class="qty-inc" aria-label="Aumentar unidades">+</button>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm btn-add-cart" data-id="${prod.id}">
              + Agregar al carrito
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* Carrito por Unidades */
function addToCart(prodId, size, qty) {
  const prod = appState.products.find(p => p.id === prodId);
  if (!prod) return;

  const existing = cart.find(item => item.id === prodId && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      size,
      qty
    });
  }
  renderCart();
  openCart();
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const totalUnits = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  document.getElementById("cartCount").textContent = totalUnits;
  document.getElementById("cartTotalUnits").textContent = totalUnits;
  document.getElementById("cartTotalPrice").textContent = formatCLP(totalPrice);

  if (cart.length === 0) {
    container.innerHTML = `<p class="muted" style="text-align:center; margin-top:2rem;">Tu carrito está vacío. Elige las unidades de tus disfraces favoritos.</p>`;
    return;
  }

  container.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-meta">Talla: <strong>${item.size}</strong> • ${formatCLP(item.price)} c/u</div>
      </div>
      <div class="qty-stepper">
        <button type="button" data-cart-dec="${idx}">−</button>
        <span>${item.qty}</span>
        <button type="button" data-cart-inc="${idx}">+</button>
      </div>
    </div>
  `).join("");
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartOverlay").classList.remove("hidden");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartOverlay").classList.add("hidden");
}

/* Modal Gestor de Productos */
function openProductModal(prodId = null) {
  const modal = document.getElementById("productModal");
  const deleteBtn = document.getElementById("deleteProdBtn");
  document.getElementById("editProdImageFile").value = "";

  if (prodId) {
    const prod = appState.products.find(p => p.id === prodId);
    document.getElementById("productModalTitle").textContent = "Editar Disfraz";
    document.getElementById("editProdId").value = prod.id;
    document.getElementById("editProdName").value = prod.name;
    document.getElementById("editProdCategory").value = prod.category;
    document.getElementById("editProdPrice").value = prod.price;
    document.getElementById("editProdSizes").value = prod.sizes.join(", ");
    document.getElementById("editProdDesc").value = prod.desc;
    document.getElementById("editProdImageUrl").value = prod.image;
    updateImagePreview(prod.image);
    deleteBtn.classList.remove("hidden");
  } else {
    document.getElementById("productModalTitle").textContent = "Nuevo Disfraz";
    document.getElementById("editProdId").value = "";
    document.getElementById("productEditorForm").reset();
    document.getElementById("editProdSizes").value = "Infantil, S, M, L";
    document.getElementById("editProdImageUrl").value = "🎭";
    updateImagePreview("🎭");
    deleteBtn.classList.add("hidden");
  }
  modal.classList.remove("hidden");
}

function updateImagePreview(val) {
  const box = document.getElementById("imagePreviewBox");
  if (isImageUrl(val)) {
    box.innerHTML = `<img src="${val}" alt="Vista previa" />`;
  } else {
    box.textContent = val || "🎭";
  }
}

/* Exportar app.js actualizado */
function downloadUpdatedAppJs() {
  const serialized = JSON.stringify(appState, null, 2);
  fetch("app.js")
    .then(r => r.text())
    .then(code => {
      const updatedCode = code.replace(/const DEFAULT_DATA = \{[\s\S]*?\n\};/, `const DEFAULT_DATA = ${serialized};`);
      triggerDownload(updatedCode, "app.js");
    })
    .catch(() => {
      const fallback = `// Reemplaza DEFAULT_DATA en tu app.js con este bloque:\nconst DEFAULT_DATA = ${serialized};`;
      triggerDownload(fallback, "app-datos.js");
    });
}

function triggerDownload(content, filename) {
  const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* Eventos */
function bindEvents() {
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);

  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!editMode) switchTab(btn.dataset.tab);
    });
  });

  document.querySelectorAll("[data-jump-tab]").forEach(btn => {
    btn.addEventListener("click", e => {
      if (editMode) {
        e.preventDefault();
        return;
      }
      switchTab(btn.dataset.jumpTab);
    });
  });

  document.querySelector(".hero-cta a")?.addEventListener("click", e => {
    if (editMode) e.preventDefault();
  });

  document.querySelector(".brand")?.addEventListener("click", e => {
    if (editMode) e.preventDefault();
  });

  document.getElementById("categoryFilters").addEventListener("click", e => {
    if (e.target.matches(".cat-pill")) {
      activeCategory = e.target.dataset.cat;
      renderCategories();
      renderProducts();
    }
  });

  document.getElementById("searchInput").addEventListener("input", e => {
    searchQuery = e.target.value;
    renderProducts();
  });

  document.getElementById("productsGrid").addEventListener("input", e => {
    if (!editMode) return;
    const fieldEl = e.target.closest("[data-prod-field]");
    if (!fieldEl) return;
    const card = fieldEl.closest(".product-card");
    const prod = appState.products.find(p => p.id === card?.dataset.id);
    if (prod) {
      prod[fieldEl.dataset.prodField] = fieldEl.textContent.trim();
      saveState();
    }
  });

  document.getElementById("productsGrid").addEventListener("click", e => {
    const card = e.target.closest(".product-card");
    if (!card) return;

    if (e.target.matches("[data-edit-prod]")) {
      openProductModal(e.target.dataset.editProd);
      return;
    }

    const qtySpan = card.querySelector(".qty-val");
    let currentQty = parseInt(qtySpan.textContent, 10);

    if (e.target.matches(".qty-inc")) {
      qtySpan.textContent = currentQty + 1;
    } else if (e.target.matches(".qty-dec") && currentQty > 1) {
      qtySpan.textContent = currentQty - 1;
    } else if (e.target.matches(".btn-add-cart")) {
      const size = card.querySelector(".size-select").value;
      addToCart(card.dataset.id, size, currentQty);
      qtySpan.textContent = "1";
    }
  });

  document.getElementById("openCartBtn").addEventListener("click", openCart);
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", closeCart);

  document.getElementById("cartItemsContainer").addEventListener("click", e => {
    if (e.target.dataset.cartInc !== undefined) {
      cart[e.target.dataset.cartInc].qty += 1;
      renderCart();
    } else if (e.target.dataset.cartDec !== undefined) {
      const idx = e.target.dataset.cartDec;
      if (cart[idx].qty > 1) {
        cart[idx].qty -= 1;
      } else {
        cart.splice(idx, 1);
      }
      renderCart();
    }
  });

  document.getElementById("checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    if (cart.length === 0) return;

    const name = document.getElementById("customerName").value.trim();
    const totalUnits = cart.reduce((acc, i) => acc + i.qty, 0);
    const totalPrice = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
    const orderNum = "COL-" + Math.floor(1000 + Math.random() * 9000);

    document.getElementById("orderSummaryText").textContent =
      `Pedido #${orderNum} a nombre de ${name} por ${totalUnits} unidad(es) (${formatCLP(totalPrice)}).`;

    cart = [];
    renderCart();
    closeCart();
    e.target.reset();
    document.getElementById("orderModal").classList.remove("hidden");
  });

  document.getElementById("closeOrderModal").addEventListener("click", () => {
    document.getElementById("orderModal").classList.add("hidden");
  });

  /* Gestor de Edición */
  document.getElementById("editModeBtn").addEventListener("click", toggleEditMode);

  document.querySelectorAll(".editable-text").forEach(el => {
    el.addEventListener("input", () => {
      const field = el.dataset.field;
      appState.texts[field] = field === "aboutBody" ? el.innerHTML : el.textContent;
      saveState();
    });
  });

  document.getElementById("addProductBtn").addEventListener("click", () => openProductModal(null));
  document.getElementById("closeProductModal").addEventListener("click", () => {
    document.getElementById("productModal").classList.add("hidden");
  });

  document.getElementById("editProdImageUrl").addEventListener("input", e => {
    updateImagePreview(e.target.value.trim());
  });

  document.getElementById("editProdImageFile").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      document.getElementById("editProdImageUrl").value = ev.target.result;
      updateImagePreview(ev.target.result);
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("productEditorForm").addEventListener("submit", e => {
    e.preventDefault();
    const id = document.getElementById("editProdId").value;
    const prodData = {
      id: id || "prod-" + Date.now(),
      name: document.getElementById("editProdName").value.trim(),
      category: document.getElementById("editProdCategory").value.trim(),
      price: Number(document.getElementById("editProdPrice").value),
      sizes: document.getElementById("editProdSizes").value.split(",").map(s => s.trim()).filter(Boolean),
      desc: document.getElementById("editProdDesc").value.trim(),
      image: document.getElementById("editProdImageUrl").value.trim() || "🎭"
    };

    if (id) {
      const idx = appState.products.findIndex(p => p.id === id);
      if (idx !== -1) appState.products[idx] = prodData;
    } else {
      appState.products.unshift(prodData);
    }

    saveState();
    renderCategories();
    renderProducts();
    document.getElementById("productModal").classList.add("hidden");
  });

  document.getElementById("deleteProdBtn").addEventListener("click", () => {
    const id = document.getElementById("editProdId").value;
    appState.products = appState.products.filter(p => p.id !== id);
    saveState();
    renderCategories();
    renderProducts();
    document.getElementById("productModal").classList.add("hidden");
  });

  document.getElementById("resetDataBtn").addEventListener("click", () => {
    if (confirm("¿Restaurar todos los textos, precios y disfraces originales?")) {
      localStorage.removeItem(STORAGE_KEY);
      appState = structuredClone(DEFAULT_DATA);
      location.reload();
    }
  });

  document.getElementById("exportHtmlBtn").addEventListener("click", () => {
    document.getElementById("exportModal").classList.remove("hidden");
  });

  document.getElementById("closeExportModal").addEventListener("click", () => {
    document.getElementById("exportModal").classList.add("hidden");
  });

  document.getElementById("downloadAppJsBtn").addEventListener("click", downloadUpdatedAppJs);
}

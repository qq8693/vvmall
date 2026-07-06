/* Lulis Shop 共享脚本：分类抽屉、图片灯箱、商品渲染 */

/* ============ 分类抽屉 ============ */
function initCategoryDrawer() {
  const overlay = document.getElementById("categoryOverlay");
  if (!overlay) return;
  const openBtns = document.querySelectorAll("[data-open-category]");
  const closeBtn = overlay.querySelector(".close");
  function open() { overlay.classList.add("open"); }
  function close() { overlay.classList.remove("open"); }
  openBtns.forEach(b => b.addEventListener("click", open));
  if (closeBtn) closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  // 填充分类列表
  const body = overlay.querySelector(".category-panel-body");
  if (body && !body.dataset.filled) {
    body.dataset.filled = "1";
    const allItem = document.createElement("a");
    allItem.className = "cat-item";
    allItem.href = "index.html";
    allItem.innerHTML = "<span>全部商品</span><span class='count'>" + PRODUCTS.length + "</span>";
    body.appendChild(allItem);
    CATEGORIES.forEach(c => {
      const count = getProductsByCategory(c.id).length;
      const el = document.createElement("a");
      el.className = "cat-item";
      el.href = "category.html?cat=" + c.id;
      el.innerHTML = "<span>" + c.name + "</span><span class='count'>" + count + "</span>";
      body.appendChild(el);
    });
  }
}

/* ============ 图片灯箱 ============ */
let lbState = { imgs: [], idx: 0 };
function initLightbox() {
  let lb = document.getElementById("lightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.id = "lightbox";
    lb.className = "lightbox";
    lb.innerHTML =
      '<span class="lb-close">&times;</span>' +
      '<span class="lb-nav lb-prev">&#8249;</span>' +
      '<img alt="预览">' +
      '<span class="lb-nav lb-next">&#8250;</span>' +
      '<div class="lb-counter"></div>';
    document.body.appendChild(lb);
    lb.querySelector(".lb-close").addEventListener("click", closeLightbox);
    lb.querySelector(".lb-prev").addEventListener("click", (e) => { e.stopPropagation(); navLightbox(-1); });
    lb.querySelector(".lb-next").addEventListener("click", (e) => { e.stopPropagation(); navLightbox(1); });
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") navLightbox(-1);
      else if (e.key === "ArrowRight") navLightbox(1);
    });
  }
}
function openLightbox(imgs, idx) {
  lbState.imgs = imgs; lbState.idx = idx || 0;
  const lb = document.getElementById("lightbox");
  renderLightbox();
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  const lb = document.getElementById("lightbox");
  lb.classList.remove("open");
  document.body.style.overflow = "";
}
function navLightbox(dir) {
  if (!lbState.imgs.length) return;
  lbState.idx = (lbState.idx + dir + lbState.imgs.length) % lbState.imgs.length;
  renderLightbox();
}
function renderLightbox() {
  const lb = document.getElementById("lightbox");
  const img = lb.querySelector("img");
  const counter = lb.querySelector(".lb-counter");
  img.src = lbState.imgs[lbState.idx];
  counter.textContent = (lbState.idx + 1) + " / " + lbState.imgs.length;
}

/* ============ 商品卡片渲染 ============ */
function productCardHTML(p) {
  const newBadge = p.isNew ? '<span class="new-badge">上新</span>' : "";
  // 构建封面图网格：多图商品显示最多9张小图，单图商品显示一张大图
  const allImgs = p.images && p.images.length ? p.images : [p.cover];
  const showImgs = allImgs.slice(0, 9);
  let coverHTML;
  if (showImgs.length === 1) {
    coverHTML = '<img class="cover-img" src="' + showImgs[0] + '" alt="' + escapeHTML(p.title) + '" loading="lazy" data-idx="0">';
  } else {
    // 多图：3列网格
    coverHTML = '<div class="cover-grid cols-' + Math.min(showImgs.length, 3) + '">';
    showImgs.forEach((src, i) => {
      coverHTML += '<div class="grid-cell"><img src="' + src + '" alt="' + escapeHTML(p.title) + ' 图' + (i + 1) + '" loading="lazy" data-idx="' + i + '"></div>';
    });
    coverHTML += '</div>';
    // 如果超过9张，显示 +N 提示
    if (allImgs.length > 9) {
      coverHTML += '<span class="more-badge">+' + (allImgs.length - 9) + '</span>';
    }
  }
  return (
    '<div class="product-card" data-id="' + p.id + '">' +
      '<div class="cover-wrap">' +
        newBadge +
        coverHTML +
        '<span class="zoom-hint">🔍 点击查看</span>' +
      '</div>' +
      '<div class="info">' +
        '<div class="title">' + escapeHTML(p.title) + '</div>' +
        '<div class="meta">' +
          '<span class="price">' + escapeHTML(p.price) + '</span>' +
          '<span class="date">' + p.date + '</span>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

function bindProductCards(container) {
  container.querySelectorAll(".product-card").forEach(card => {
    const id = card.getAttribute("data-id");
    const p = getProductById(id);
    if (!p) return;
    const imgs = p.images && p.images.length ? p.images : [p.cover];
    // 点击封面任意一张图 -> 放大图片（从该图索引开始）
    card.querySelectorAll(".cover-wrap img").forEach(img => {
      img.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(img.getAttribute("data-idx") || "0", 10);
        openLightbox(imgs, idx);
      });
    });
    // 点击卡片其它位置（信息区/空白） -> 跳转详情
    card.addEventListener("click", (e) => {
      if (e.target.closest(".cover-wrap")) return;
      window.location.href = "detail.html?id=" + id;
    });
  });
}

/* ============ 渲染商品列表到容器 ============ */
function renderProducts(container, list) {
  if (!list.length) {
    container.innerHTML = '<div class="empty"><div class="icon">📦</div>暂无商品</div>';
    return;
  }
  // 按日期分组
  const groups = {};
  list.slice().sort((a, b) => b.date.localeCompare(a.date)).forEach(p => {
    if (!groups[p.date]) groups[p.date] = [];
    groups[p.date].push(p);
  });
  let html = "";
  Object.keys(groups).forEach(date => {
    html += '<div class="date-group">' + formatDate(date) + '</div>';
    html += '<div class="feed-grid">';
    groups[date].forEach(p => { html += productCardHTML(p); });
    html += '</div>';
  });
  container.innerHTML = html;
  bindProductCards(container);
}

/* ============ 详情页渲染 ============ */
function renderDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const p = getProductById(id);
  const wrap = document.getElementById("detailContent");
  if (!p) {
    wrap.innerHTML = '<div class="empty"><div class="icon">😕</div>商品不存在<br><a href="index.html" style="color:#ff4d6d">返回首页</a></div>';
    return;
  }
  document.getElementById("detailTitle").textContent = p.title;
  const cat = getCategoryById(p.category);
  const gallery = p.images.map((src, i) =>
    '<div class="gitem"><img src="' + src + '" alt="详情图' + (i + 1) + '" loading="lazy"></div>'
  ).join("");
  wrap.innerHTML =
    '<div class="detail-card">' +
      '<div class="detail-gallery">' + gallery + '</div>' +
      '<div class="detail-info">' +
        '<div class="detail-title">' + escapeHTML(p.title) + '</div>' +
        '<div class="detail-price">' + escapeHTML(p.price) + '</div>' +
        '<div class="detail-meta"><span>📅 ' + p.date + '</span>' + (p.isNew ? '<span style="color:#ff4d6d">✨ 上新</span>' : '') + '</div>' +
        '<div class="detail-desc">' + escapeHTML(p.desc) + '</div>' +
        (cat ? '<a class="detail-cat-tag" href="category.html?cat=' + cat.id + '">分类：' + cat.name + '</a>' : '') +
      '</div>' +
    '</div>';
  // 绑定图片放大
  wrap.querySelectorAll(".detail-gallery .gitem").forEach((item, i) => {
    item.addEventListener("click", () => openLightbox(p.images, i));
  });
}

/* ============ 分类页渲染 ============ */
function renderCategory() {
  const params = new URLSearchParams(window.location.search);
  const catId = params.get("cat");
  const cat = getCategoryById(catId);
  const titleEl = document.getElementById("catTitle");
  const subEl = document.getElementById("catSub");
  if (catId && cat) {
    titleEl.textContent = cat.name;
    subEl.textContent = "共 " + getProductsByCategory(catId).length + " 件商品";
  } else {
    titleEl.textContent = "全部商品";
    subEl.textContent = "共 " + PRODUCTS.length + " 件商品";
  }
  const list = getProductsByCategory(catId);
  renderProducts(document.getElementById("productList"), list);
}

/* ============ 首页渲染 ============ */
function renderHome() {
  const params = new URLSearchParams(window.location.search);
  const tab = params.get("tab") || "all";
  document.querySelectorAll(".tab").forEach(t => {
    t.classList.toggle("active", t.getAttribute("data-tab") === tab);
  });
  let list = PRODUCTS;
  if (tab === "new") list = getNewProducts();
  renderProducts(document.getElementById("productList"), list);
}

/* ============ 工具函数 ============ */
function escapeHTML(s) {
  if (s == null) return "";
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}
function formatDate(d) {
  const today = new Date().toISOString().slice(0, 10);
  if (d === today) return "今天";
  const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (d === yest) return "昨天";
  return d;
}

/* ============ 初始化 ============ */
document.addEventListener("DOMContentLoaded", () => {
  initLightbox();
  initCategoryDrawer();
});

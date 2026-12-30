"use strict";

const products = [
  {id:101,name:"Pulse Wireless Headphones",category:"Electronics",price:2499,description:"Immersive wireless audio with soft ear cushions and up to 30 hours of battery life.",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",rating:4.8,availability:"In Stock",featured:true},
  {id:102,name:"SmartFit Activity Watch",category:"Electronics",price:3299,description:"A slim activity watch with heart-rate tracking, notifications and a bright colour display.",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",rating:4.6,availability:"In Stock",featured:true},
  {id:103,name:"Pocket Bluetooth Speaker",category:"Electronics",price:1299,description:"Compact wireless speaker with rich sound, easy pairing and a durable travel-ready finish.",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80",rating:4.5,availability:"In Stock",featured:false},
  {id:104,name:"Urban Daypack",category:"Accessories",price:899,description:"A lightweight everyday backpack with padded straps and organised internal pockets.",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",rating:4.7,availability:"In Stock",featured:true},
  {id:105,name:"Classic Leather Wallet",category:"Accessories",price:749,description:"A refined everyday wallet with secure card slots and a minimal slim profile.",image:"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=80",rating:4.4,availability:"In Stock",featured:false},
  {id:106,name:"Minimal Steel Sunglasses",category:"Accessories",price:1199,description:"Modern lightweight sunglasses with UV protection and a polished steel frame.",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80",rating:4.3,availability:"Low Stock",featured:false},
  {id:107,name:"Focus A5 Notebook Set",category:"Stationery",price:399,description:"A set of three premium dotted notebooks for planning, sketching and idea capture.",image:"https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=80",rating:4.9,availability:"In Stock",featured:true},
  {id:108,name:"Desk Pen & Pencil Kit",category:"Stationery",price:299,description:"A smooth-writing stationery kit with gel pens, pencils and a compact desk case.",image:"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=80",rating:4.2,availability:"In Stock",featured:false},
  {id:109,name:"Creative Marker Collection",category:"Stationery",price:649,description:"A vibrant 24-colour marker set for lettering, illustration and creative journaling.",image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80",rating:4.7,availability:"In Stock",featured:false},
  {id:110,name:"Ceramic Aroma Diffuser",category:"Home Essentials",price:1599,description:"A quiet ceramic diffuser that adds calming fragrance and soft ambient light to any room.",image:"https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=700&q=80",rating:4.6,availability:"In Stock",featured:false},
  {id:111,name:"Soft Cotton Throw",category:"Home Essentials",price:799,description:"A breathable cotton throw with a soft weave, perfect for sofas, reading corners and travel.",image:"https://images.unsplash.com/photo-1583845112203-29329902332e?auto=format&fit=crop&w=700&q=80",rating:4.5,availability:"In Stock",featured:false},
  {id:112,name:"Modern Desk Organiser",category:"Home Essentials",price:549,description:"A clean, compact organiser for pens, cables and small desk essentials.",image:"https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=700&q=80",rating:4.1,availability:"Low Stock",featured:false}
];

const STORAGE_KEY = "shopsphere-cart-v1";
let cart = {};
let toastTimer;

const el = id => document.getElementById(id);
const productGrid = el("productGrid");
const featuredGrid = el("featuredGrid");
const cartDrawer = el("cartDrawer");
const drawerOverlay = el("drawerOverlay");

function formatCurrency(value) {
  return value.toLocaleString("en-IN",{style:"currency",currency:"INR"});
}

function fallbackImage(name,category) {
  const label = (name || "ShopSphere").slice(0,24).replace(/&/g,"&amp;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#dff4ff"/><stop offset="1" stop-color="#9bdcf5"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><circle cx="350" cy="195" r="95" fill="#fff" opacity=".75"/><text x="350" y="215" text-anchor="middle" font-family="Arial" font-size="74" font-weight="700" fill="#0b1f3a">S</text><text x="350" y="350" text-anchor="middle" font-family="Arial" font-size="22" font-weight="700" fill="#0b1f3a">${label}</text><text x="350" y="380" text-anchor="middle" font-family="Arial" font-size="13" fill="#4e667e">${category || "ShopSphere"}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function imageMarkup(product,className="") {
  return `<img class="${className}" src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src=fallbackImage('${product.name.replace(/'/g,"\\'")}','${product.category}')">`;
}

function productCard(product) {
  const unavailable = product.availability !== "In Stock";
  return `<article class="product-card">
    <div class="product-image-wrap">${imageMarkup(product)}
      <span class="availability ${unavailable?"out":""}">${product.availability}</span>
      <button class="view-btn" type="button" data-detail="${product.id}" aria-label="View ${product.name} details">⊙</button>
    </div>
    <div class="card-body">
      <span class="card-category">${product.category}</span>
      <h3 class="card-name">${product.name}</h3>
      <div class="card-rating">★ ${product.rating} <span>rating</span></div>
      <div class="card-bottom"><span class="price">${formatCurrency(product.price)}</span><button class="add-btn" type="button" data-add="${product.id}" ${unavailable?"disabled":""}>${unavailable?"Unavailable":"Add to Cart"}</button></div>
    </div>
  </article>`;
}

function renderFeatured() {
  featuredGrid.innerHTML = products.filter(p=>p.featured).map(productCard).join("");
}

function getFilteredProducts() {
  const search = el("searchInput").value.trim().toLowerCase();
  const category = el("categoryFilter").value;
  const sort = el("sortFilter").value;
  const rating = Number(el("ratingFilter").value);
  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(search) &&
    (category==="All" || p.category===category) &&
    p.rating>=rating
  );
  if(sort==="low") filtered.sort((a,b)=>a.price-b.price);
  if(sort==="high") filtered.sort((a,b)=>b.price-a.price);
  if(sort==="rating") filtered.sort((a,b)=>b.rating-a.rating);
  return filtered;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  productGrid.innerHTML = filtered.map(productCard).join("");
  el("resultCount").textContent = `${filtered.length} of ${products.length} products`;
  el("noResults").hidden = filtered.length!==0;
  productGrid.hidden = filtered.length===0;
  const category = el("categoryFilter").value;
  const search = el("searchInput").value.trim();
  const rating = el("ratingFilter").value;
  const chips = [];
  if(category!=="All") chips.push(category);
  if(search) chips.push(`Search: ${search}`);
  if(rating!=="0") chips.push(`${rating}★ & above`);
  const filterContainer=el("activeFilter");
  filterContainer.replaceChildren();
  chips.forEach(chip=>{
    const span=document.createElement("span");
    span.className="filter-chip";
    span.textContent=chip;
    filterContainer.append(span);
  });
}

function resetFilters() {
  el("searchInput").value="";
  el("categoryFilter").value="All";
  el("sortFilter").value="default";
  el("ratingFilter").value="0";
  renderProducts();
}

function showToast(message) {
  const toast = el("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"),2400);
}

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return {};
    const parsed = JSON.parse(raw);
    if(!parsed || typeof parsed!=="object" || Array.isArray(parsed)) return {};
    const valid = {};
    Object.entries(parsed).forEach(([id,q])=>{
      const product = products.find(p=>p.id===Number(id));
      if(product && Number.isInteger(q) && q>0) valid[id]=q;
    });
    return valid;
  } catch(error) {
    console.warn("ShopSphere: invalid saved cart was reset.",error);
    localStorage.removeItem(STORAGE_KEY);
    return {};
  }
}

function saveCart() {
  try { localStorage.setItem(STORAGE_KEY,JSON.stringify(cart)); }
  catch(error) { console.error("ShopSphere: cart could not be saved.",error); showToast("Cart could not be saved on this browser."); }
}

function addToCart(id) {
  const product = products.find(p=>p.id===Number(id));
  if(!product || product.availability!=="In Stock") return;
  const key=String(product.id);
  cart[key]=(cart[key]||0)+1;
  saveCart();
  renderCart();
  showToast(`${product.name} added to cart`);
}

function changeQuantity(id,delta) {
  const key=String(id);
  if(!cart[key]) return;
  const next=cart[key]+Number(delta);
  if(next<=0) removeItem(id);
  else { cart[key]=next; saveCart(); renderCart(); }
}

function removeItem(id) {
  const key=String(id);
  if(!cart[key]) return;
  const product=products.find(p=>p.id===Number(id));
  delete cart[key];
  saveCart();
  renderCart();
  showToast(`${product?product.name:"Item"} removed`);
}

function clearCart() {
  cart={};
  saveCart();
  renderCart();
  showToast("Cart cleared");
}

function calculateTotals() {
  const subtotal = Object.entries(cart).reduce((sum,[id,q])=>{
    const product=products.find(p=>p.id===Number(id));
    return product ? sum + product.price*q : sum;
  },0);
  const itemCount = Object.values(cart).reduce((sum,q)=>sum+q,0);
  const delivery = subtotal===0 || subtotal>=500 ? 0 : 40;
  return {subtotal,itemCount,delivery,grandTotal:subtotal+delivery};
}

function renderCart() {
  const totals=calculateTotals();
  el("cartCount").textContent=totals.itemCount;
  const entries=Object.entries(cart);
  if(!entries.length) {
    el("cartItems").innerHTML=`<div class="empty-cart"><div class="empty-icon">🛒</div><h3>Your cart is empty</h3><p>Add a few favourites and they’ll appear here.</p><button class="btn btn-primary" type="button" data-close-cart>Continue Shopping</button></div>`;
  } else {
    el("cartItems").innerHTML=entries.map(([id,q])=>{
      const product=products.find(p=>p.id===Number(id));
      if(!product) return "";
      return `<div class="cart-item">${imageMarkup(product)}
        <div><div class="cart-item-name">${product.name}</div><div class="cart-item-unit">${formatCurrency(product.price)} each</div>
          <div class="quantity-control"><button type="button" data-quantity="${id}" data-delta="-1" aria-label="Decrease ${product.name} quantity">−</button><span>${q}</span><button type="button" data-quantity="${id}" data-delta="1" aria-label="Increase ${product.name} quantity">+</button></div>
        </div><div><div class="cart-item-total">${formatCurrency(product.price*q)}</div><button class="remove-item" type="button" data-remove="${id}">Remove</button></div>
      </div>`;
    }).join("");
  }
  el("freeDelivery").textContent=totals.subtotal===0 ? "Add products to start your order." : totals.subtotal>=500 ? "✓ You unlocked free delivery!" : `${formatCurrency(500-totals.subtotal)} more to unlock free delivery`;
  el("cartSummary").innerHTML=`<div class="summary-row"><span>Subtotal (${totals.itemCount} items)</span><b>${formatCurrency(totals.subtotal)}</b></div>
    <div class="summary-row"><span>Delivery</span><b>${totals.delivery===0?"FREE":formatCurrency(totals.delivery)}</b></div>
    <div class="summary-row total"><span>Grand Total</span><b>${formatCurrency(totals.grandTotal)}</b></div>
    <div class="summary-actions"><button class="clear-btn" type="button" data-clear-cart ${entries.length?"":"disabled"}>Clear Cart</button><button class="checkout-btn" type="button" data-checkout ${entries.length?"":"disabled"}>Proceed to Checkout</button></div>`;
}

function openCart() {
  cartDrawer.classList.add("open");
  drawerOverlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden","false");
  document.body.classList.add("no-scroll");
  el("closeCart").focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  drawerOverlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden","true");
  document.body.classList.remove("no-scroll");
}

function openDetail(id) {
  const product=products.find(p=>p.id===Number(id));
  if(!product) return;
  el("detailContent").innerHTML=`<div class="detail-layout">${imageMarkup(product)}
    <div class="detail-info"><span class="card-category">${product.category}</span><h2>${product.name}</h2><div class="card-rating">★ ${product.rating} <span>customer rating</span></div><p class="description">${product.description}</p><div class="detail-price">${formatCurrency(product.price)}</div><div class="detail-status">${product.availability==="In Stock"?"✓ In stock and ready to order":"Currently unavailable"}</div><button class="btn btn-primary" type="button" data-detail-add="${product.id}" ${product.availability!=="In Stock"?"disabled":""}>Add to Cart</button></div></div>`;
  el("detailDialog").showModal();
}

function openCheckout() {
  if(!Object.keys(cart).length) return;
  const totals=calculateTotals();
  const lines=Object.entries(cart).map(([id,q])=>{
    const p=products.find(x=>x.id===Number(id));
    return p?`<div class="checkout-line"><span>${p.name} × ${q}</span><span>${formatCurrency(p.price*q)}</span></div>`:"";
  }).join("");
  el("checkoutContent").innerHTML=`${lines}<div class="checkout-totals"><div class="summary-row"><span>Subtotal</span><b>${formatCurrency(totals.subtotal)}</b></div><div class="summary-row"><span>Delivery</span><b>${totals.delivery===0?"FREE":formatCurrency(totals.delivery)}</b></div><div class="summary-row total"><span>Grand Total</span><b>${formatCurrency(totals.grandTotal)}</b></div></div><button class="btn btn-primary checkout-confirm" type="button" id="confirmOrder">Confirm Demo Order</button>`;
  closeCart();
  el("checkoutDialog").showModal();
}

function confirmOrder() {
  el("checkoutContent").innerHTML=`<div class="confirmation"><div>✓</div><h2>Order Confirmed!</h2><p>Your demo order has been confirmed successfully. No payment was taken and no real order was placed.</p><button class="btn btn-primary" type="button" data-close-dialog="checkoutDialog">Continue Shopping</button></div>`;
  cart={};
  saveCart();
  renderCart();
}

document.addEventListener("click",event=>{
  const add=event.target.closest("[data-add]");
  const detail=event.target.closest("[data-detail]");
  const detailAdd=event.target.closest("[data-detail-add]");
  const quantity=event.target.closest("[data-quantity]");
  const remove=event.target.closest("[data-remove]");
  const category=event.target.closest("[data-category]");
  const closeDialog=event.target.closest("[data-close-dialog]");
  if(add) addToCart(add.dataset.add);
  if(detail) openDetail(detail.dataset.detail);
  if(detailAdd) { addToCart(detailAdd.dataset.detailAdd); el("detailDialog").close(); }
  if(quantity) changeQuantity(quantity.dataset.quantity,quantity.dataset.delta);
  if(remove) removeItem(remove.dataset.remove);
  if(event.target.closest("[data-clear-cart]")) clearCart();
  if(event.target.closest("[data-checkout]")) openCheckout();
  if(event.target.closest("[data-close-cart]")) closeCart();
  if(category) {
    el("categoryFilter").value=category.dataset.category;
    renderProducts();
    el("products").scrollIntoView({behavior:"smooth"});
  }
  if(closeDialog) el(closeDialog.dataset.closeDialog).close();
  if(event.target.id==="confirmOrder") confirmOrder();
});

el("cartTrigger").addEventListener("click",openCart);
el("closeCart").addEventListener("click",closeCart);
drawerOverlay.addEventListener("click",closeCart);
el("menuToggle").addEventListener("click",()=>{
  const open=el("navLinks").classList.toggle("open");
  el("menuToggle").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>el("navLinks").classList.remove("open")));
["searchInput","categoryFilter","sortFilter","ratingFilter"].forEach(id=>el(id).addEventListener(id==="searchInput"?"input":"change",renderProducts));
el("resetFilters").addEventListener("click",resetFilters);
el("backToTop").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
window.addEventListener("scroll",()=>el("backToTop").classList.toggle("show",window.scrollY>500));
document.addEventListener("keydown",event=>{if(event.key==="Escape" && cartDrawer.classList.contains("open")) closeCart();});

cart=loadCart();
renderFeatured();
renderProducts();
renderCart();

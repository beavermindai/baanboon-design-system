/* global React, SectionHeader */
const { useState: useStateProd } = React;

const PRODUCTS = [
  { img: "product-1.jpg", name: "Sapphire Hand Brush", price: "฿ 980", tag: "Hand brush", aspect: "3/4" },
  { img: "product-2.jpg", name: "Tin Tall", price: "฿ 1,250", tag: "Sweeper", aspect: "3/4" },
  { img: "product-3.jpg", name: "Emerald Companion", price: "฿ 1,400", tag: "Hand brush", aspect: "3/4" },
  { img: "product-4.jpg", name: "Bid Classic", price: "฿ 1,490", tag: "Sweeper", aspect: "3/4" },
  { img: "product-5.jpg", name: "Workshop Bundle", price: "฿ 2,200", tag: "Set", aspect: "3/2" },
  { img: "product-6.jpg", name: "Walnut Handle", price: "฿ 1,150", tag: "Hand brush", aspect: "3/4" },
  { img: "product-7.jpg", name: "Tall Tin Indigo", price: "฿ 1,380", tag: "Sweeper", aspect: "3/4" },
  { img: "product-8.jpg", name: "Linen Stand", price: "฿ 980", tag: "Hand brush", aspect: "3/4" },
  { img: "product-9.jpg", name: "Pair · Natural", price: "฿ 1,890", tag: "Set", aspect: "3/2" },
  { img: "product-10.jpg", name: "Ribbon Hanger", price: "฿ 820", tag: "Mini", aspect: "3/4" },
];

function ProductPage({ onOpen }) {
  const [filter, setFilter] = useStateProd("All");
  const tags = ["All", "Hand brush", "Sweeper", "Set", "Mini"];
  const shown = filter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.tag === filter);

  return (
    <main className="bb-page">
      <SectionHeader accent="— our product.">OUR PRODUCT</SectionHeader>

      <div className="bb-note">
        <span className="bb-note__pencil">✎</span>
        <span><strong>Baan Boon's Note:</strong> To purchase our products, feel free to visit <a href="#">Line My Shop</a> (Thailand) or <a href="#">Instagram</a> (International).</span>
      </div>

      <div className="bb-filters">
        {tags.map((t) => (
          <button key={t} className={"bb-chip " + (filter === t ? "is-on" : "")} onClick={() => setFilter(t)}>{t}</button>
        ))}
        <span className="bb-filters__count">{shown.length} of {PRODUCTS.length}</span>
      </div>

      <div className="bb-product-grid">
        {shown.map((p) => (
          <button key={p.img} className="bb-product-card" onClick={() => onOpen && onOpen(p)} style={{ gridColumn: p.aspect === "3/2" ? "span 2" : "span 1" }}>
            <div className="bb-product-card__img" style={{ backgroundImage: `url(../../assets/${p.img})`, aspectRatio: p.aspect }} />
            <div className="bb-product-card__body">
              <span className="bb-eyebrow">{p.tag}</span>
              <h4 className="bb-product-card__name">{p.name}</h4>
              <span className="bb-product-card__price">{p.price}</span>
            </div>
          </button>
        ))}
      </div>
    </main>
  );
}

function ProductDetail({ product, onClose }) {
  if (!product) return null;
  return (
    <div className="bb-overlay" onClick={onClose}>
      <div className="bb-detail" onClick={(e) => e.stopPropagation()}>
        <button className="bb-detail__close" onClick={onClose} aria-label="Close">×</button>
        <div className="bb-detail__img" style={{ backgroundImage: `url(../../assets/${product.img})` }} />
        <div className="bb-detail__info">
          <span className="bb-eyebrow">{product.tag}</span>
          <h2 className="bb-detail__name">{product.name}</h2>
          <p className="bb-detail__price">{product.price}</p>
          <p className="bb-detail__copy">Hand-bound sorghum bristle, dyed with natural pigment. Each piece is made by an artisan in our workshop in Thailand and signed on the binding thread. Pollen-free; safe on wood, marble, carpet, and delicate surfaces.</p>
          <ul className="bb-detail__meta">
            <li><span>Bristle</span><span>Sorghum, pollen-free</span></li>
            <li><span>Handle</span><span>Salvaged hardwood</span></li>
            <li><span>Binding</span><span>Cotton thread, hand-tied</span></li>
            <li><span>Length</span><span>32 cm</span></li>
          </ul>
          <div className="bb-detail__actions">
            <button className="bb-btn bb-btn--primary">ORDER ON LINE</button>
            <button className="bb-btn bb-btn--text">DM on Instagram →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ProductPage, ProductDetail });

function Hero({ cart, setCart }) {
  const menuSections = [
    {
      title: "Biscuit Waffles",
      items: [
        { name: "Dark Chocolate Waffle", price: 60 },
        { name: "Triple Chocolate Waffle", price: 70 },
        { name: "Oreo Heaven Waffle", price: 70 },
        { name: "KitKat Crunch Waffle", price: 70 },
        { name: "Biscoff Waffle", price: 90 },
        { name: "Dry Fruits Day Waffle", price: 90 },
      ],
    },
    {
      title: "Dessert Bowl",
      items: [
        { name: "The Dark Chocolate Bowl", price: 80, priceNote: "Large: ₹160" },
        { name: "Triple Chocolate Bowl", price: 90, priceNote: "Large: ₹170" },
        { name: "Oreo Chocolate Bowl", price: 90, priceNote: "Large: ₹180" },
        { name: "KitKat Crunch Bowl", price: 90, priceNote: "Large: ₹180" },
        { name: "Biscoff Bowl", price: 100, priceNote: "Large: ₹200" },
      ],
    },
    {
      title: "Mini Pancakes",
      items: [
        { name: "Chocolate Heaven Pancakes (6 pcs)", price: 60, priceNote: "12 pcs: ₹120" },
        { name: "Milky Mania Pancakes (6 pcs)", price: 60, priceNote: "12 pcs: ₹120" },
        { name: "KitKat Crush Pancakes (6 pcs)", price: 70, priceNote: "12 pcs: ₹130" },
        { name: "Triple Chocolate Pancakes (6 pcs)", price: 70, priceNote: "12 pcs: ₹130" },
      ],
    },
  ];

  const categories = [
    "Fresh Cakes and Bakes",
    "Cookies and Baked Goods",
    "Snacks and Bites",
    "Nut Butters and Spreads",
    "Granola and Breakfast",
    "Gift Hampers",
  ];

  const testimonials = [
    { name: "Malaika", text: "The dark chocolate treats are divine and clean." },
    { name: "Simran", text: "These cookies are indulgent but still balanced." },
    { name: "Namita", text: "My family loves the millet bread and granola." },
  ];

  const addItem = (item) => {
    const existing = cart.find((i) => i.name === item.name);

    if (existing) {
      const updatedCart = cart.map((i) =>
        i.name === item.name ? { ...i, qty: i.qty + 1 } : i
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  return (
    <main>
      <section className="hero">
        <div className="hero-logo-wrap">
          <img
            src="/desert-station-logo.png"
            alt="The Desert Station logo"
            className="hero-logo"
          />
        </div>
        <p className="pill">Freshly Baked • Rich in Taste • Made for you</p>
        <h2 className="hero-alt-title">THE डेजर्ट स्टेशन</h2>
        <h1>The Desert Station</h1>
        <p className="hero-sub">
          Late night cravings solved
        </p>
        <a href="#shop" className="hero-cta">
          Explore best sellers
        </a>
      </section>

      <section id="categories" className="section-wrap">
        <h2>Shop By Type</h2>
        <div className="category-grid">
          {categories.map((category) => (
            <article key={category} className="category-card">
              <p>{category}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="shop" className="section-wrap">
        <h2>Menu Highlights</h2>
        {menuSections.map((section) => (
          <div key={section.title} className="menu-section">
            <h3 className="menu-section-title">{section.title}</h3>
            <div className="product-grid">
              {section.items.map((item) => (
                <article key={item.name} className="product-card">
                  <h3>{item.name}</h3>
                  <p className="product-price">Starting at ₹{item.price}</p>
                  {item.priceNote ? <p className="price-note">{item.priceNote}</p> : null}
                  <button onClick={() => addItem({ name: item.name, price: item.price })}>
                    Add to cart
                  </button>
                </article>
              ))}
            </div>
          </div>
        ))}
        <article className="offer-card">
          <h3>Special Offers</h3>
          <p>Buy 2 full dessert bowls and get ₹20 OFF.</p>
          <p>Mini Pancakes (12 pcs) + ₹10 OFF.</p>
          <p className="offer-contact">Contact: Vishal Sanas - 8779579882</p>
          <p className="offer-contact">Instagram: The_Dessert_Station_</p>
        </article>
      </section>

      <section id="testimonials" className="section-wrap">
        <h2>Trusted by our community</h2>
        <div className="review-grid">
          {testimonials.map((review) => (
            <article key={review.name} className="review-card">
              <p>{review.text}</p>
              <span>- {review.name}</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Hero;
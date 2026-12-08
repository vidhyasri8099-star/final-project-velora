
import { useState, useEffect } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Classic Leather Handbag",
    category: "Handbags",
    price: 1299,
    rating: 4.8,
    image: "photo-1584917865442-de89df76afd3",
    badge: "BESTSELLER",
  },
  {
    id: 2,
    name: "Elegant Wrist Watch",
    category: "Fashion",
    price: 899,
    rating: 4.6,
    image: "photo-1524592094714-0f0654e20314",
    badge: "TRENDING",
  },
  {
    id: 3,
    name: "Premium Sneakers",
    category: "Shoes",
    price: 1499,
    rating: 4.7,
    image: "photo-1542291026-7eec264c27ff",
    badge: "POPULAR",
  },
  {
    id: 4,
    name: "Golden Pearl Necklace",
    category: "Jewellery",
    price: 699,
    rating: 4.5,
    image: "photo-1611652022419-a9419f74343d",
    badge: "NEW",
  },
  {
    id: 5,
    name: "Hydrating Face Cream",
    category: "Skincare",
    price: 499,
    rating: 4.4,
    image: "photo-1608248543803-ba4f8c70ae0b",
    badge: "POPULAR",
  },
  {
    id: 6,
    name: "Luxury Makeup Collection",
    category: "Makeup",
    price: 999,
    rating: 4.8,
    image: "photo-1596462502278-27bfdc403348",
    badge: "BESTSELLER",
  },
  {
    id: 7,
    name: "Everyday Shoulder Bag",
    category: "Handbags",
    price: 1099,
    rating: 4.5,
    image: "photo-1548036328-c9fa89d128fa",
    badge: "NEW",
  },
  {
    id: 8,
    name: "Women's Elegant Heels",
    category: "Shoes",
    price: 1199,
    rating: 4.6,
    image: "photo-1543163521-1bf539c55dd2",
    badge: "TRENDING",
  },
  {
    id: 9,
    name: "Statement Earrings",
    category: "Jewellery",
    price: 399,
    rating: 4.3,
    image: "photo-1535632066927-ab7c9ab60908",
    badge: "NEW",
  },
  {
    id: 10,
    name: "Floral Luxury Perfume",
    category: "Perfume",
    price: 799,
    rating: 4.7,
    image: "photo-1594035910387-fea47794261f",
    badge: "POPULAR",
  },
  {
    id: 11,
    name: "Summer Fashion Dress",
    category: "Fashion",
    price: 1399,
    rating: 4.6,
    image: "photo-1539109136881-3be0616acf4b",
    badge: "NEW",
  },
  {
    id: 12,
    name: "Vitamin C Face Serum",
    category: "Skincare",
    price: 699,
    rating: 4.5,
    image: "photo-1620916566398-39f1143ab7be",
    badge: "BESTSELLER",
  },
];

const categories = [
  "All",
  "Fashion",
  "Handbags",
  "Shoes",
  "Jewellery",
  "Skincare",
  "Makeup",
  "Perfume",
];

const money = (amount) =>
  `₹${amount.toLocaleString("en-IN")}`;

function App() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [page, setPage] = useState("home");
  const [showCart, setShowCart] = useState(false);
  useEffect(() => {
  fetch("https://velora-backend-v7dk.onrender.com/api/products")
    .then((response) => response.json())
    .then((data) => {
      setProducts(
        data.products.map((product) => ({
          ...product,
          id: product._id,
          badge: product.offer,
        }))
      );
      setLoading(false);
    })
    .catch((error) => {
      console.error("Error fetching products:", error);
      setLoading(false);
    });
}, []);
  

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    house: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliverySlot, setDeliverySlot] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [orderNumber, setOrderNumber] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const deliveryCharge = subtotal === 0 || subtotal >= 999 ? 0 : 49;

  const total = Math.max(
    0,
    subtotal + deliveryCharge - discount
  );

  const addToCart = (product) => {
    setCart((previous) => {
      const exists = previous.find(
        (item) => item.id === product.id
      );

      if (exists) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });

    setShowCart(true);
  };

  const updateQuantity = (id, amount) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );

    setDiscount(0);
    setCouponMessage("");
  };

  const removeFromCart = (id) => {
    setCart((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setDiscount(0);
    setCouponMessage("");
  };

  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const handleAddress = (event) => {
    setAddress({
      ...address,
      [event.target.name]: event.target.value,
    });
  };

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();

    if (code === "VELORA10" && subtotal > 0) {
      setDiscount(Math.round(subtotal * 0.1));
      setCouponMessage("10% discount applied successfully!");
    } else if (code === "WELCOME20" && subtotal > 0) {
      setDiscount(Math.round(subtotal * 0.2));
      setCouponMessage("20% discount applied successfully!");
    } else {
      setDiscount(0);
      setCouponMessage("Invalid coupon code.");
    }
  };

  const goToCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setShowCart(false);
    setPage("checkout");
    window.scrollTo(0, 0);
  };

  const placeOrder = (event) => {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const newOrderNumber =
      "VEL" + Date.now().toString().slice(-7);

    setOrderNumber(newOrderNumber);
    setCart([]);
    setDiscount(0);
    setCoupon("");
    setPage("success");

    window.scrollTo(0, 0);
  };

  const today = new Date();
  const minDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  )
    .toISOString()
    .split("T")[0];

  return (
    <div className="velora">

      {/* NAVIGATION */}
      <header className="navbar">
        <button
          className="logo"
          onClick={() => setPage("home")}
        >
          VELORA<span>.</span>
        </button>

        <nav>
          <button onClick={() => setPage("home")}>Home</button>
          <button
            onClick={() => {
              setPage("home");
              document
                .getElementById("products")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Shop
          </button>
          <button
            onClick={() => {
              setPage("home");
              setCategory("All");
            }}
          >
            Collections
          </button>
        </nav>

        <div className="nav-right">
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage("home");
            }}
          />

          <button
            className="cart-nav"
            onClick={() => setShowCart(true)}
          >
            ♡ Wishlist ({wishlist.length})
          </button>

          <button
            className="cart-nav"
            onClick={() => setShowCart(true)}
          >
            Bag ({cartCount})
          </button>
        </div>
      </header>

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          <section className="hero">
            <div className="hero-content">
              <p className="eyebrow">THE NEW COLLECTION</p>

              <h1>
                A little luxury.
                <br />
                A lot of <i>you.</i>
              </h1>

              <p className="hero-description">
                Discover thoughtfully selected fashion,
                beauty and lifestyle essentials.
              </p>

              <button
                className="primary-button"
                onClick={() =>
                  document
                    .getElementById("products")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                EXPLORE COLLECTION →
              </button>
            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
                alt="Fashion collection"
              />
            </div>
          </section>

          {/* BENEFITS */}
          <section className="benefits">
            <div>
              <span>✦</span>
              <p>Curated Collections</p>
            </div>
            <div>
              <span>◇</span>
              <p>Quality Products</p>
            </div>
            <div>
              <span>♡</span>
              <p>Easy Shopping</p>
            </div>
            <div>
              <span>↗</span>
              <p>Free Delivery Above ₹999</p>
            </div>
          </section>

          {/* CATEGORY */}
          <section className="category-section">
            <div className="section-title">
              <p className="eyebrow">FIND YOUR STYLE</p>
              <h2>Shop by Category</h2>
            </div>

            <div className="category-list">
              {categories.map((item) => (
                <button
                  key={item}
                  className={
                    category === item
                      ? "category active-category"
                      : "category"
                  }
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </section>

          {/* PRODUCTS */}
          <section className="products-section" id="products">
            <div className="section-title product-title">
              <div>
                <p className="eyebrow">THE VELORA EDIT</p>
                <h2>Our Best Picks</h2>
              </div>

              <p>{filteredProducts.length} products</p>
            </div>

            <div className="product-grid">
              {filteredProducts.map((product) => {
                const oldPrice = Math.round(
                  product.price * 1.25
                );

                return (
                  <article
                    className="product-card"
                    key={product.id}
                  >
                    <div className="product-image">
                      <img
                        src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=650&q=85`}
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://placehold.co/600x700?text=VELORA";
                        }}
                      />

                      <span className="product-badge">
                        {product.badge}
                      </span>

                      <button
                        className="heart-button"
                        onClick={() =>
                          toggleWishlist(product.id)
                        }
                      >
                        {wishlist.includes(product.id)
                          ? "♥"
                          : "♡"}
                      </button>
                    </div>

                    <div className="product-details">
                      <p className="product-category">
                        {product.category}
                      </p>

                      <h3>{product.name}</h3>

                      <p className="product-rating">
                        ★ {product.rating} / 5
                      </p>

                      <div className="product-price">
                        <strong>{money(product.price)}</strong>
                        <del>{money(oldPrice)}</del>
                        <span>20% OFF</span>
                      </div>

                      <button
                        className="add-button"
                        onClick={() => addToCart(product)}
                      >
                        ADD TO BAG +
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {filteredProducts.length === 0 && (
              <div className="no-products">
                No products found. Try another search.
              </div>
            )}
          </section>
        </>
      )}

      {/* CHECKOUT PAGE */}
      {page === "checkout" && (
        <section className="checkout-page">
          <button
            className="back-button"
            onClick={() => setPage("home")}
          >
            ← Continue Shopping
          </button>

          <div className="checkout-heading">
            <p className="eyebrow">ALMOST YOURS</p>
            <h1>Complete Your Order</h1>
            <p>Just a few details before your VELORA package arrives.</p>
          </div>

          <form
            className="checkout-layout"
            onSubmit={placeOrder}
          >
            <div className="checkout-main">

              {/* ADDRESS */}
              <div className="checkout-card">
                <h2>01. Delivery Address</h2>

                <div className="form-grid">
                  <label>
                    Full Name
                    <input
                      name="name"
                      value={address.name}
                      onChange={handleAddress}
                      placeholder="Your full name"
                      required
                    />
                  </label>

                  <label>
                    Mobile Number
                    <input
                      name="phone"
                      type="tel"
                      pattern="[6-9][0-9]{9}"
                      value={address.phone}
                      onChange={handleAddress}
                      placeholder="10-digit mobile number"
                      required
                    />
                  </label>

                  <label className="full-width">
                    House / Flat Number
                    <input
                      name="house"
                      value={address.house}
                      onChange={handleAddress}
                      placeholder="House number"
                      required
                    />
                  </label>

                  <label className="full-width">
                    Street / Area
                    <input
                      name="street"
                      value={address.street}
                      onChange={handleAddress}
                      placeholder="Street and area"
                      required
                    />
                  </label>

                  <label>
                    City
                    <input
                      name="city"
                      value={address.city}
                      onChange={handleAddress}
                      placeholder="City"
                      required
                    />
                  </label>

                  <label>
                    State
                    <input
                      name="state"
                      value={address.state}
                      onChange={handleAddress}
                      placeholder="State"
                      required
                    />
                  </label>

                  <label>
                    PIN Code
                    <input
                      name="pincode"
                      value={address.pincode}
                      onChange={handleAddress}
                      pattern="[0-9]{6}"
                      placeholder="6-digit PIN"
                      required
                    />
                  </label>
                </div>
              </div>

              {/* DELIVERY */}
              <div className="checkout-card">
                <h2>02. Delivery Schedule</h2>

                <label className="date-label">
                  Select Delivery Date
                  <input
                    type="date"
                    min={minDate}
                    value={deliveryDate}
                    onChange={(e) =>
                      setDeliveryDate(e.target.value)
                    }
                    required
                  />
                </label>

                <p className="field-heading">
                  Select a Time Slot
                </p>

                <div className="slot-grid">
                  {[
                    "9 AM – 12 PM",
                    "12 PM – 3 PM",
                    "3 PM – 6 PM",
                    "6 PM – 9 PM",
                  ].map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      className={
                        deliverySlot === slot
                          ? "slot selected-slot"
                          : "slot"
                      }
                      onClick={() => setDeliverySlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* PAYMENT */}
              <div className="checkout-card">
                <h2>03. Payment Method</h2>

                {[
                  "Cash on Delivery",
                  "UPI",
                  "Debit / Credit Card",
                  "Net Banking",
                ].map((method) => (
                  <label
                    className="payment-method"
                    key={method}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method}
                      checked={payment === method}
                      onChange={(e) =>
                        setPayment(e.target.value)
                      }
                    />

                    <span>{method}</span>
                  </label>
                ))}

                <p className="demo-note">
                  Demo payment selection only. No actual payment is collected.
                </p>
              </div>
            </div>

            {/* ORDER SUMMARY */}
            <aside className="checkout-summary">
              <h2>Your Order</h2>

              {cart.map((item) => (
                <div
                  className="checkout-product"
                  key={item.id}
                >
                  <img
                    src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=150&q=80`}
                    alt={item.name}
                  />

                  <div>
                    <h4>{item.name}</h4>
                    <p>Qty: {item.quantity}</p>
                  </div>

                  <strong>
                    {money(item.price * item.quantity)}
                  </strong>
                </div>
              ))}

              <div className="coupon-section">
                <label htmlFor="coupon">Coupon Code</label>

                <div className="coupon-row">
                  <input
                    id="coupon"
                    value={coupon}
                    onChange={(e) =>
                      setCoupon(e.target.value)
                    }
                    placeholder="Enter code"
                  />

                  <button
                    type="button"
                    onClick={applyCoupon}
                  >
                    APPLY
                  </button>
                </div>

                <p className="coupon-message">
                  {couponMessage}
                </p>

                <small>Try VELORA10 or WELCOME20</small>
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </div>

              <div className="summary-row">
                <span>Delivery</span>
                <strong>
                  {deliveryCharge === 0
                    ? "FREE"
                    : money(deliveryCharge)}
                </strong>
              </div>

              <div className="summary-row">
                <span>Discount</span>
                <strong>- {money(discount)}</strong>
              </div>

              <div className="summary-total">
                <span>Total Amount</span>
                <strong>{money(total)}</strong>
              </div>

              <button
                className="place-order-button"
                type="submit"
              >
                PLACE ORDER →
              </button>

              <p className="secure-message">
                Your order details are ready.
              </p>
            </aside>
          </form>
        </section>
      )}

      {/* ORDER SUCCESS */}
      {page === "success" && (
        <section className="success-page">
          <div className="success-card">
            <div className="success-icon">✓</div>

            <p className="eyebrow">THANK YOU FOR SHOPPING</p>

            <h1>Order Placed!</h1>

            <p>
              Your VELORA order has been recorded successfully.
            </p>

            <div className="order-number">
              Order ID: <strong>{orderNumber}</strong>
            </div>

            <p className="demo-note">
              This is a demonstration order. No real payment or delivery booking has taken place.
            </p>

            <button
              className="primary-button"
              onClick={() => setPage("home")}
            >
              CONTINUE SHOPPING
            </button>
          </div>
        </section>
      )}

      {/* CART DRAWER */}
      {showCart && (
        <div
          className="cart-overlay"
          onClick={() => setShowCart(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-header">
              <div>
                <p className="eyebrow">YOUR SELECTION</p>
                <h2>Shopping Bag ({cartCount})</h2>
              </div>

              <button
                className="close-button"
                onClick={() => setShowCart(false)}
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div>♡</div>
                <h3>Your bag is waiting</h3>
                <p>Add something beautiful to your collection.</p>

                <button
                  className="primary-button"
                  onClick={() => setShowCart(false)}
                >
                  EXPLORE PRODUCTS
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img
                        src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=200&q=80`}
                        alt={item.name}
                      />

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p>{money(item.price)}</p>

                        <div className="quantity">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, -1)
                            }
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateQuantity(item.id, 1)
                            }
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="remove-link"
                          onClick={() =>
                            removeFromCart(item.id)
                          }
                        >
                          Remove
                        </button>
                      </div>

                      <strong>
                        {money(item.price * item.quantity)}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="cart-footer">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <strong>{money(subtotal)}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Delivery</span>
                    <strong>
                      {deliveryCharge === 0
                        ? "FREE"
                        : money(deliveryCharge)}
                    </strong>
                  </div>

                  <div className="summary-total">
                    <span>Total</span>
                    <strong>
                      {money(subtotal + deliveryCharge)}
                    </strong>
                  </div>

                  <button
                    className="place-order-button"
                    onClick={goToCheckout}
                  >
                    PROCEED TO CHECKOUT →
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <h2>VELORA<span>.</span></h2>
          <p>Everyday elegance, thoughtfully selected.</p>
        </div>

        <p>© 2026 VELORA. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
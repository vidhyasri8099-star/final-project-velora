import { useState } from "react";
import "./Checkout.css";

function Checkout({ cart, onBack }) {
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
  const [paymentMode, setPaymentMode] = useState("Cash on Delivery");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge = subtotal >= 999 || subtotal === 0 ? 0 : 49;
  const total = subtotal + deliveryCharge - discount;

  const handleAddressChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();

    if (code === "VELORA10") {
      setDiscount(Math.round(subtotal * 0.1));
      setMessage("10% discount applied successfully!");
    } else if (code === "WELCOME20") {
      setDiscount(Math.round(subtotal * 0.2));
      setMessage("20% discount applied successfully!");
    } else {
      setDiscount(0);
      setMessage("Invalid coupon code.");
    }
  };

  const placeOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (!deliveryDate || !deliverySlot) {
      alert("Please select delivery date and time.");
      return;
    }

    const orderId = "VEL" + Date.now().toString().slice(-7);

    alert(
      `Order placed successfully!\n\nOrder ID: ${orderId}\nPayment: ${paymentMode}\nTotal: ₹${total.toLocaleString("en-IN")}\nExpected Delivery: ${deliveryDate}\nTime: ${deliverySlot}`
    );
  };

  const today = new Date();
  const minDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  )
    .toISOString()
    .split("T")[0];

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <button onClick={onBack}>← Back to Shopping</button>
        <h1>VELORA CHECKOUT</h1>
        <p>Complete your order with us</p>
      </div>

      <form className="checkout-layout" onSubmit={placeOrder}>
        <div className="checkout-left">

          <section className="checkout-card">
            <h2>01. Delivery Address</h2>

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={address.name}
              onChange={handleAddressChange}
              required
            />

            <label>Mobile Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="10-digit mobile number"
              pattern="[6-9][0-9]{9}"
              value={address.phone}
              onChange={handleAddressChange}
              required
            />

            <label>House / Flat Number</label>
            <input
              type="text"
              name="house"
              placeholder="House number"
              value={address.house}
              onChange={handleAddressChange}
              required
            />

            <label>Street / Area</label>
            <input
              type="text"
              name="street"
              placeholder="Street and area"
              value={address.street}
              onChange={handleAddressChange}
              required
            />

            <div className="checkout-row">
              <div>
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={address.city}
                  onChange={handleAddressChange}
                  required
                />
              </div>

              <div>
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={address.state}
                  onChange={handleAddressChange}
                  required
                />
              </div>
            </div>

            <label>PIN Code</label>
            <input
              type="text"
              name="pincode"
              placeholder="6-digit PIN code"
              pattern="[0-9]{6}"
              value={address.pincode}
              onChange={handleAddressChange}
              required
            />
          </section>

          <section className="checkout-card">
            <h2>02. Delivery Schedule</h2>

            <label>Choose Delivery Date</label>
            <input
              type="date"
              min={minDate}
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              required
            />

            <label>Choose Delivery Time</label>

            <div className="delivery-slots">
              {[
                "9 AM - 12 PM",
                "12 PM - 3 PM",
                "3 PM - 6 PM",
                "6 PM - 9 PM",
              ].map((slot) => (
                <button
                  type="button"
                  key={slot}
                  className={
                    deliverySlot === slot ? "slot active-slot" : "slot"
                  }
                  onClick={() => setDeliverySlot(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          </section>

          <section className="checkout-card">
            <h2>03. Payment Method</h2>

            {[
              "Cash on Delivery",
              "UPI",
              "Debit / Credit Card",
              "Net Banking",
            ].map((mode) => (
              <label className="payment-option" key={mode}>
                <input
                  type="radio"
                  name="payment"
                  value={mode}
                  checked={paymentMode === mode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                />
                {mode}
              </label>
            ))}

            <p className="payment-note">
              Demo checkout: No actual payment will be collected.
            </p>
          </section>
        </div>

        <div className="checkout-right">
          <section className="checkout-card">
            <h2>04. Order Summary</h2>

            {cart.map((item) => (
              <div className="summary-product" key={item.id}>
                <div>
                  <h4>{item.name}</h4>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}

            <div className="coupon-box">
              <label>Have a Coupon?</label>

              <div className="coupon-input">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />

                <button type="button" onClick={applyCoupon}>
                  APPLY
                </button>
              </div>

              <p className="coupon-message">{message}</p>
              <small>Try VELORA10 or WELCOME20</small>
            </div>

            <div className="summary-line">
              <span>Subtotal</span>
              <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
            </div>

            <div className="summary-line">
              <span>Delivery Charges</span>
              <strong>
                {deliveryCharge === 0
                  ? "FREE"
                  : `₹${deliveryCharge}`}
              </strong>
            </div>

            <div className="summary-line">
              <span>Discount</span>
              <strong>- ₹{discount.toLocaleString("en-IN")}</strong>
            </div>

            <div className="summary-total">
              <span>Grand Total</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <button
              className="place-order-button"
              type="submit"
            >
              PLACE ORDER
            </button>

            <p className="secure-note">
              Secure & Simple Demo Checkout
            </p>
          </section>
        </div>
      </form>
    </div>
  );
}

export default Checkout;
import { useCart } from "../../context/CartContext/CartContext";

const Checkout = () => {
  const { cart, totalPrice } = useCart();

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <h2>Order Summary</h2>

      {cart.map((item) => (
        <div key={item.id} style={{ marginBottom: 10 }}>
          {item.title} × {item.qty}
          <span style={{ float: "right" }}>
            ₹{(item.price * item.qty).toFixed(2)}
          </span>
        </div>
      ))}

      <hr />
      <h3>Total: ₹{totalPrice.toFixed(2)}</h3>

      <button style={{ width: "100%", marginTop: 15 }}>
        Place Order
      </button>
    </div>
  );
};

export default Checkout;

import { useCart } from "../../context/CartContext/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalPrice,
  } = useCart();

  if (cart.length === 0)
    return <h2 style={{ padding: 20 }}>Your cart is empty</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            gap: 15,
            marginBottom: 15,
            background: "#fff",
            padding: 10,
            borderRadius: 6,
          }}
        >
          <img src={item.image} width="60" />

          <div style={{ flex: 1 }}>
            <h4>{item.title}</h4>
            <p>₹{item.price}</p>

            <div>
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <span style={{ margin: "0 10px" }}>{item.qty}</span>
              <button onClick={() => increaseQty(item.id)}>+</button>
            </div>
          </div>

          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{totalPrice.toFixed(2)}</h3>

      <Link to="/checkout">
        <button style={{ marginTop: 10 }}>
          Proceed to Checkout
        </button>
      </Link>
    </div>
  );
};

export default Cart;

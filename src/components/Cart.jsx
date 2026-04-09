import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map(item => (
        <div key={item.id} style={{
          borderBottom: "1px solid #ccc",
          marginBottom: "10px",
          padding: "10px"
        }}>
          <h4>{item.title}</h4>
          <p>₹ {item.price}</p>

          <button 
            onClick={() => removeFromCart(item.id)}
            style={{
              background: "red",
              color: "#fff",
              border: "none",
              padding: "5px 10px",
              borderRadius: "5px"
            }}
          >
            Remove ❌
          </button>
        </div>
      ))}

      <h3>Total: ₹ {total.toFixed(2)}</h3>

      <Link to="/checkout">
        <button style={{
          padding: "10px 20px",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "6px"
        }}>
          Proceed to Checkout ✅
        </button>
      </Link>
    </div>
  );
}

export default Cart;
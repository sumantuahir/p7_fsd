import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { clearCart } = useContext(CartContext);

  const handleOrder = () => {
    alert("Order Placed Successfully 🎉");
    clearCart();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>

      <input placeholder="Name" /><br /><br />
      <input placeholder="Email" /><br /><br />
      <input placeholder="Address" /><br /><br />

      <button onClick={handleOrder}>
        Place Order 🚀
      </button>
    </div>
  );
}

export default Checkout;
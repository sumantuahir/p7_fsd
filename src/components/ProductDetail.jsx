import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(res => setProduct(res.data));
  }, [id]);

  return (
    <div style={{
      padding: "40px",
      textAlign: "center"
    }}>
      <img 
        src={product.image} 
        style={{ height: "250px", objectFit: "contain" }} 
      />

      <h2>{product.title}</h2>

      <p style={{ maxWidth: "600px", margin: "auto" }}>
        {product.description}
      </p>

      <h3 style={{ color: "green" }}>₹ {product.price}</h3>

      <button 
        onClick={() => addToCart(product)}
        style={{
          padding: "10px 20px",
          background: "green",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Add to Cart 🛒
      </button>
    </div>
  );
}

export default ProductDetail;
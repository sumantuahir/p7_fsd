import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div>
      <h2 style={{ padding: "20px" }}>🛍 Products</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px"
      }}>
        {products.map(p => (
          <div key={p.id} style={{
            border: "1px solid #ddd",
            padding: "15px",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            background: "#fff"
          }}>
            <img 
              src={p.image} 
              style={{ height: "150px", objectFit: "contain" }} 
            />

            <h4 style={{ fontSize: "14px", margin: "10px 0" }}>
              {p.title.substring(0, 40)}...
            </h4>

            <p style={{ fontWeight: "bold" }}>₹ {p.price}</p>

            <Link to={`/product/${p.id}`}>
              <button style={{
                padding: "8px 12px",
                background: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}>
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
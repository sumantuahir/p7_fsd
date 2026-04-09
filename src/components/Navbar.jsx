import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 30px",
      background: "#111",
      color: "#fff",
      alignItems: "center"
    }}>
      <h2>🛍 Product App</h2>

      <div>
        <Link to="/" style={{ color: "#fff", marginRight: "20px" }}>
          Home
        </Link>
        <Link to="/cart" style={{ color: "#fff" }}>
          Cart
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
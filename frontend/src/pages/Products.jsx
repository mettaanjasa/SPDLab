import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }
 
    axios
        .get("https://metta-spdlab.onrender.com/products")
        .then((response) => {
          setProducts(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
  <div className="products-page">
    <h1 className="products-title">
      Dice Sets
    </h1>

    <p className="products-subtitle">
      Curated treasures for every adventurer.
    </p>

      <div
    style={{
      display: "flex",
      justifyContent: "flex-end",
      marginBottom: "20px",
    }}
    >
  
  <button
    onClick={handleLogout}
    style={{
      padding: "10px 18px",
      border: "none",
      borderRadius: "8px",
      background: "#8b5cf6",
      color: "white",
      cursor: "pointer",
      fontWeight: "600",
    }}
    >
      Logout
  </button>
  </div>


    <div className="products-grid">
      {products.map((product) => (
        <Link
          key={product._id}
          to={`/products/${product._id}`}
          className="product-link"
        >
          <div className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />

            <h3>{product.name}</h3>

            <p>
              Rp{" "}
              {product.price.toLocaleString("id-ID")}
            </p>
          </div>
        </Link>
      ))}
    </div>
  </div>
);
}

export default Products;
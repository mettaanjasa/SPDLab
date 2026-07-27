import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5001/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  if (!product) {
    return <h1>Loading...</h1>;
  }

  return (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "3rem 1.5rem",
    }}
  >
    <div
      style={{
        background: "#1b1b1b",
        border: "1px solid #2a2a2a",
        borderRadius: "24px",
        padding: "2.5rem",
        maxWidth: "800px",
        width: "100%",
        textAlign: "center",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "100%",
          maxWidth: "500px",
          height: "300px",
          objectFit: "cover",
          borderRadius: "20px",
          display: "block",
          margin: "0 auto 2rem",
        }}
      />

      <h1
        className="title-font"
        style={{
          fontSize: "2.8rem",
          marginBottom: "0.75rem",
        }}
      >
        {product.name}
      </h1>

      <h2
        style={{
          color: "#a78bfa",
          marginBottom: "2rem",
        }}
      >
        Rp {product.price.toLocaleString("id-ID")}
      </h2>

      <p
        style={{
          color: "#cfcfcf",
          lineHeight: "1.8",
          maxWidth: "650px",
          margin: "0 auto",
        }}
      >
        {product.description}
      </p>
    </div>
    </div>
    );
}

export default ProductDetails;
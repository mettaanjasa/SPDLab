import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
        textAlign: "center",
      }}
    >

      <h1
        className="title-font"
        style={{
          fontSize: "4rem",
          marginBottom: "1rem",
          color: "#c1a6ff",
          letterSpacing: "3px",
        }}
      >
        The Dice Hoard
      </h1>

      <img
        src="https://i.pinimg.com/736x/75/c0/ac/75c0acce14de235ca87a3f53e1a7c1e5.jpg"
        alt="Fantasy Dice Banner"
        style={{
          width: "100%",
          maxWidth: "700px",
          height: "300px",
          objectFit: "cover",
          borderRadius: "20px",
          marginBottom: "1rem",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        }}
      />

      <p
        style={{
          color: "#b8b8b8",
          maxWidth: "500px",
          lineHeight: "1.4",
          marginBottom: "2.5rem",
        }}
      >
        Curated dice sets for adventurers,
        storytellers, and dungeon masters.
        Discover your next set of treasures.
      </p>

      <button
      onClick={() => navigate("/login")}
      style={{
        padding: "14px 70px",
        border: "none",
        borderRadius: "20px",
        background: "#8b5cf6",
        color: "white",
        fontSize: "1.5rem",
        cursor: "pointer",
        fontWeight: "600",
      }}
    >
      Login
    </button>

<p
  style={{
    marginTop: "20px",
    color: "#b8b8b8",
  }}
>
  Don't have an account?{" "}
  <span
    onClick={() => navigate("/register")}
    style={{
      color: "#8b5cf6",
      fontWeight: "600",
      cursor: "pointer",
      textDecoration: "underline",
    }}
  >
    Sign Up
  </span>
</p>
    </div>
  );
}

export default Home;
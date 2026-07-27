import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const handleLogin = async () => {
        try {
            const response = await axios.post(
                "https://metta-spdlab.onrender.com/login",
                {
                    login,
                    password,
                }
            );
            
            localStorage.setItem(
                "token",
                response.data.token
            );
            
            alert("Login successful!");
            
            navigate("/products");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Login failed."
            );
        }
    };

    return (
    <div
        style={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        }}
    >
    <div
        style={{
            background: "#1b1b1b",
            padding: "40px",
            borderRadius: "20px",
            width: "380px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        }}
    >
        <h1
            className="title-font"
            style={{
                textAlign: "center",
                marginBottom: "30px",
            }}
        >
            Welcome back, Adventurer
        </h1>

        <input
            type="text"
            placeholder="Email or Username"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            style={{
                width: "100%",
                padding: "12px",
                marginBottom: "15px",
                borderRadius: "10px",
                border: "1px solid #444",
                background: "#2a2a2a",
                color: "white",
                boxSizing: "border-box",
            }}
        />

        <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
                setPassword(e.target.value)
            }
            style={{
                width: "100%",
                padding: "12px",
                marginBottom: "25px",
                borderRadius: "10px",
                border: "1px solid #444",
                background: "#2a2a2a",
                color: "white",
                boxSizing: "border-box",
            }}
        />

        <button
            onClick={handleLogin}
            style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "none",
                background: "#8b5cf6",
                color: "white",
                cursor: "pointer",
                fontWeight: "600",
            }}
        >
            Login
        </button>

        <p
            style={{
                marginTop: "20px",
                color: "#858585",
                textAlign: "center",
                fontStyle: 'italic',
                fontSize: "0.9rem",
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
                textAlign: "center",
                fontStyle: 'normal',
            }}
        >
            Sign Up
        </span>
        </p>
        </div>
        </div>
    );
}

export default Login;
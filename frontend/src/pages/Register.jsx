import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const [confirmPassword, setConfirmPassword] =
        useState("");

    const handleRegister = async () => {
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }
        try {
            await axios.post(
                "https://metta-spdlab.onrender.com/register",
                {
                    username,
                    email,
                    password,
                }
            );

            alert("Registration successful!");

            navigate("/login");
          } catch (error) {

            alert(
                error.response?.data?.message ||
                "Registration failed."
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
            width: "500px",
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
            Create Your Account
        </h1>

        <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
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
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
        

        <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) =>
                setConfirmPassword(e.target.value)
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
            onClick={handleRegister}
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
            Register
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
            Have an account?{" "}
        <span
            onClick={() => navigate("/login")}
            style={{
                color: "#8b5cf6",
                fontWeight: "600",
                cursor: "pointer",
                textDecoration: "underline",
                textAlign: "center",
                fontStyle: 'normal',
            }}
        >
            Log In
        </span>
        </p>
        </div>
        </div>
    );
}

export default Register;
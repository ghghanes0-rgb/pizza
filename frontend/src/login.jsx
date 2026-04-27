import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        const res = await fetch("http://localhost:4000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message);
            return;
        }

        localStorage.setItem("user", JSON.stringify(data));

        if (data.role === "admin") {
            navigate("/admin");
        } else {
            navigate("/menu");
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>🍕 Login</h2>

                <form onSubmit={handleLogin} style={styles.form}>
                    <input
                        type="email"
                        placeholder="Email"
                        style={styles.input}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        style={styles.input}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit" style={styles.button}>
                        Login
                    </button>
                </form>

                <p style={styles.text}>
                    {" "}
                    <span style={styles.link} onClick={() => navigate("/register")}>
                        Register
                    </span>
                </p>
            </div>
        </div>
    );
}

const styles = {
    container: {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #000, #333)",
    },

    card: {
        width: "350px",
        padding: "30px",
        borderRadius: "15px",
        background: "#c86418",
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        textAlign: "center",
    },

    title: {
        marginBottom: "20px",
    },

    form: {
        display: "flex",
        flexDirection: "column",
    },

    input: {
        padding: "12px",
        marginBottom: "15px",
        borderRadius: "8px",
        border: "1px solid #da9321",
        outline: "none",
    },

    button: {
        padding: "12px",
        background: "#000",
        color: "#ffffff",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
    },

    text: {
        marginTop: "15px",
        fontSize: "14px",
    },

    link: {
        color: "blue",
        cursor: "pointer",
        fontWeight: "bold",
    },
};

export default Login;
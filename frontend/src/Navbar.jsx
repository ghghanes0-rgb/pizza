import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    const goToCart = () => {
        if (!user) {
            alert(" Logincart");
            navigate("/login");
        } else {
            navigate("/cart");
        }
    };

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div style={styles.nav}>
            <h2>🍕 Pizza</h2>

            <div>
                {/* 🛒 Cart */}
                <button onClick={goToCart} style={styles.btn}>
                    Cart 🛒
                </button>

                {/* 🔐 Login / Logout */}
                {!user ? (
                    <Link to="/login" style={styles.link}>
                        Login
                    </Link>
                ) : (
                    <button onClick={logout} style={styles.logout}>
                        Logout
                    </button>
                )}
            </div>
        </div>
    );
}

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#000",
        color: "#fff",
    },
    btn: {
        marginRight: "15px",
        padding: "5px 10px",
        cursor: "pointer",
    },
    link: {
        color: "#fff",
        textDecoration: "none",
    },
    logout: {
        background: "red",
        color: "#fff",
        border: "none",
        padding: "5px 10px",
        cursor: "pointer",
    },
};

export default Navbar;
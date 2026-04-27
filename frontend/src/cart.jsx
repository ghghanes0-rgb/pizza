import React from "react";
import "./cart.css";

function Cart({ cart, removeFromCart }) {

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="cart-container">

            <h2 className="cart-title">🛒 Mon Panier</h2>

            {cart.length === 0 ? (
                <p className="empty-cart">Panier vide</p>
            ) : (
                <div className="cart-items">

                    {cart.map((item, index) => (
                        <div className="cart-item" key={index}>

                            <span>🍕 {item.name}</span>

                            <span className="cart-price">
                                {item.price} DA
                            </span>

                            {/* 🗑️ DELETE BUTTON */}
                            <button
                                onClick={() => removeFromCart(index)}
                                style={{
                                    background: "red",
                                    color: "white",
                                    border: "none",
                                    padding: "5px 10px",
                                    borderRadius: "6px",
                                    cursor: "pointer"
                                }}
                            >
                                Supprimer
                            </button>

                        </div>
                    ))}

                </div>
            )}

            {cart.length > 0 && (
                <div className="cart-total">
                    Total : {total} DA
                </div>
            )}

        </div>
    );
}

export default Cart;
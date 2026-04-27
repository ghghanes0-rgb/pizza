import React from "react";
import Navbar from "./Navbar";
import "./carte.css";

function Carte({ addToCart, cart }) {

    const pizzas = [
        { _id: 1, name: "Margherita", price: 700, image: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9" },
        { _id: 2, name: "Pepperoni", price: 900, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e" },
        { _id: 3, name: "Poulet", price: 850, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591" },
        { _id: 4, name: "Viande", price: 950, image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65" }
    ];

    return (
        <div>

            {/* Navbar */}
            <Navbar cartCount={cart.length} />

            <div style={{ padding: "20px", display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "20px" }}>

                {pizzas.map((pizza) => (
                    <div key={pizza._id} style={{ background: "white", padding: "10px" }}>

                        <img src={pizza.image} alt="" style={{ width: "100%", height: "150px", objectFit: "cover" }} />

                        <h3>{pizza.name}</h3>
                        <p>{pizza.price} DA</p>

                        <button
                            className="command-btn"
                            onClick={() => addToCart(pizza)}
                        >
                            Commander 🍕
                        </button>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default Carte;
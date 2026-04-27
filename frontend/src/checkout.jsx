import { useState } from "react";
import axios from "axios";

function Checkout() {
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");

    const order = {
        items: [{ name: "Pizza Viande", price: 800, qty: 1 }],
        total: 800,
        name,
        address,
        phone
    };

    const placeOrder = async () => {
        await axios.post("http://localhost:4000/api/orders", order);
        alert("Order placed 🚚💵 Cash on delivery");
    };

    return (
        <div className="checkout-container">

            <div className="checkout-card">

                <h2>🚚 Delivery Info</h2>

                <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
                <input placeholder="Address" onChange={(e) => setAddress(e.target.value)} />
                <input placeholder="Phone" onChange={(e) => setPhone(e.target.value)} />

                <div className="order-summary">
                    💵 Payment: Cash on Delivery<br />
                    🚚 Delivery in 30-45 min
                </div>

                <button onClick={placeOrder}>
                    Confirm Order 🍕
                </button>

            </div>

        </div>
    );
}

export default Checkout;


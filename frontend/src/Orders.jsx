import React from "react";
import "./admin.css";

function Orders() {
    const orders = [
        {
            id: 1,
            user: "Ali",
            items: "Margherita + Pepsi",
            total: 1200,
            status: "Pending"
        },
        {
            id: 2,
            user: "Sara",
            items: "Pepperoni",
            total: 900,
            status: "Delivered"
        },
        {
            id: 3,
            user: "Yacine",
            items: "Poulet + Fanta",
            total: 1100,
            status: "On way"
        }
    ];

    return (
        <div className="page">

            <h1>📦 Orders Management</h1>

            <div className="list">

                {orders.map(o => (
                    <div className="card" key={o.id}>
                        <h3>👤 {o.user}</h3>
                        <p>🍕 {o.items}</p>
                        <p>💰 {o.total} DA</p>
                        <span className={`status ${o.status}`}>
                            {o.status}
                        </span>
                    </div>
                ))}

            </div>

        </div>
    );
}

export default Orders;
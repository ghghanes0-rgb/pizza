import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "./admin.css";
import "./adminPages.css";

function AdminLayout() {
    const navigate = useNavigate();

    return (
        <div className="admin-container">

            <div className="admin-sidebar">
                <h2> Pizza Admin</h2>

                <ul>
                    
                    <li onClick={() => navigate("/admin/pizzas")}>Pizzas</li>
                    <li onClick={() => navigate("/admin/orders")}>Orders</li>
                    
                </ul>
            </div>

            <div className="admin-content">
                <Outlet />
            </div>

        </div>
    );
}

export default AdminLayout;
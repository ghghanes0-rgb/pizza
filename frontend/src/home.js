import React, { useEffect, useState } from "react";
import axios from "axios";
import PizzaCard from "./PizzaCard";
import "./home.css";

function Home() {
    const [pizzas, setPizzas] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:4000/api/pizzas")
            .then(res => setPizzas(res.data))
            .catch(err => console.log(err));
    }, []);

    const addToCart = (pizza) => {
        alert(`${pizza.name} ajouté au panier`);
    };

    return (
        <div className="home">
            <h1>🍕 Pizza Maison</h1>
            <div className="pizza-grid">
                {pizzas.map((pizza) => (
                    <PizzaCard key={pizza._id} pizza={pizza} addToCart={addToCart} />
                ))}
            </div>
        </div>
    );
}

export default Home;
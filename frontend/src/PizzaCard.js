import React from "react";

function PizzaCard({ pizza, addToCart }) {
    return (
        <div className="pizza-card">
            <img src={pizza.image} alt={pizza.name} />
            <h3>{pizza.name}</h3>
            <p>{pizza.description}</p>
            <h4>{pizza.price} DA</h4>
            <button onClick={() => addToCart(pizza)}>Ajouter au panier</button>
        </div>
    );
}

export default PizzaCard;
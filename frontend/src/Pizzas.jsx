import React, { useEffect, useState } from "react";
import "./admin.css";

function Pizzas() {
    const [pizzas, setPizzas] = useState();

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    useEffect(() => {
        const fetcghPizzas = async () => {
            const response = await fetch("http://localhost:4000/api/pizzas", {
                method: "GET",
                headers: { "Content-Type": "application/json" }
            });
            console.log("response", response);
            const data = await response.json();
            console.log("pizzas", data);
            setPizzas(data);
        };
        fetcghPizzas();
    }, []);

    const addPizza = async () => {
        const newPizza = {
            id: Date.now(),
            name: name,
            price: price
        };
        const response = await fetch("http://localhost:4000/api/pizzas/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: name,
                price: price
            })
        });
        console.log("response", response);
        const data = await response.json();

        setPizzas([...pizzas, data]);

        // clear inputs
        setName("");
        setPrice("");
    
   
};

const deletePizza = (id) => {
    setPizzas(pizzas.filter(p => p.id !== id));
};

return (
    <div className="page">

        <h1>🍕 Pizzas Management</h1>

        {/* ADD */}
        <div className="form">
            <input
                placeholder="Pizza name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <button onClick={addPizza}>Add Pizza</button>
        </div>

        {/* LIST */}
        <div className="list">
            {pizzas && pizzas.map(p => (
                <div className="card" key={p.id}>
                    <h3>{p.name}</h3>
                    <p>{p.price} DA</p>

                    <button onClick={() => deletePizza(p.id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>

    </div>
);
}

export default Pizzas;
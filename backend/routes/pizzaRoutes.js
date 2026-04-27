const express = require("express");
const router = express.Router();
const Pizza = require("../models/Pizza");


// =====================
// GET ALL PIZZAS
// =====================
router.get("/", async (req, res) => {
    const pizzas = await Pizza.find();
    res.json(pizzas);
});


// =====================
// ADD PIZZA
// =====================
router.post("/add", async (req, res) => {
    try {
        const pizza = new Pizza({
            name: req.body.name,
            price: req.body.price,
           
        });

        const saved = await pizza.save();
        res.json(saved);

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: err.message });
    }
});


// =====================
// DELETE PIZZA
// =====================
router.delete("/:id", async (req, res) => {
    try {
        await Pizza.findByIdAndDelete(req.params.id);
        res.json({ message: "Pizza deleted" });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
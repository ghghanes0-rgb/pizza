const router = require("express").Router();
const Order = require("../models/order");

// PRICES
const prices = {
    Margherita: 500,
    Viande: 800,
    Poulet: 700,
    Thon: 750,
    Pepperoni: 900
};

// CREATE ORDER
router.post("/", async (req, res) => {
    const totalPrice = prices[req.body.pizzaType] * req.body.quantity;

    const order = new Order({
        ...req.body,
        price: totalPrice
    });

    await order.save();
    res.json(order);
});

// GET USER ORDERS
router.get("/user/:id", async (req, res) => {
    const orders = await Order.find({ userId: req.params.id });
    res.json(orders);
});

// GET ALL (ADMIN)
router.get("/", async (req, res) => {
    const orders = await Order.find();
    res.json(orders);
});

// UPDATE STATUS (ADMIN)
router.put("/:id", async (req, res) => {
    const order = await Order.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true }
    );

    res.json(order);
});

// DELETE ORDER
router.delete("/:id", async (req, res) => {
    await Order.findByIdAndDelete(req.params.id);
    res.json("Deleted");
});

module.exports = router;
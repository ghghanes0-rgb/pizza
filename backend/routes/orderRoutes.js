const express = require("express");
const router = express.Router();
const Order = require("../models/order");

// CREATE ORDER
router.post("/", async (req, res) => {
    const order = new Order(req.body);
    await order.save();
    res.json(order);
});

// GET ALL ORDERS (ADMIN)
router.get("/", async (req, res) => {
    const orders = await Order.find();
    res.json(orders);
});

// UPDATE STATUS
router.put("/:id", async (req, res) => {
    const order = await Order.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(order);
});

module.exports = router;
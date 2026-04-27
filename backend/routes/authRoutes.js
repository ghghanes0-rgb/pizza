const express = require("express");
const router = express.Router();
const Order = require("../models/order");
const auth = require("../middleware/authMiddleware");

// CREATE ORDER
router.post("/", async (req, res) => {
    const order = new Order(req.body);
    await order.save();
    res.json(order);
});

// GET ORDERS (ADMIN)
router.get("/", auth, async (req, res) => {
    if (req.user.role !== "admin")
        return res.status(403).json("Forbidden");

    const orders = await Order.find();
    res.json(orders);
});

// UPDATE STATUS
router.put("/:id", auth, async (req, res) => {
    const order = await Order.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(order);
});

module.exports = router;
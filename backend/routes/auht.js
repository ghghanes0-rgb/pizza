const express = require("express");
const router = express.Router();
const User = require("../models/user");

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }

    if (user.password !== password) {
        return res.status(400).json({ message: "Wrong password" });
    }

    res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    });
});


router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    const user = await User.create({ name, email, password });

    res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: "user"
    });
});

module.exports = router;
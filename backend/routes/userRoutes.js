const express = require("express");
const router = express.Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET = "pizza_secret_key";


// =======================
// REGISTER
// =======================
router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
        name,
        email,
        password: hashedPassword
    });

    await user.save();

    res.json({ message: "User created" });
});


// =======================
// LOGIN
// =======================
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({ message: "Wrong password" });
    }

    // JWT token
    const token = jwt.sign(
        { id: user._id, role: user.role },
        SECRET,
        { expiresIn: "1d" }
    );

    res.json({
        token,
        user: {
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
});

module.exports = router;
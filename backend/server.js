const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auht");
const userRoutes = require("./routes/userRoutes");

const pizzaRoutes = require("./routes/pizzaRoutes");

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/pizza")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));


const app = express();

app.use(cors(
    options = {
        origin: "http://localhost:3000",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"]
    }
));
app.use(express.json());

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/pizzas", pizzaRoutes);
app.use("/api/users", userRoutes);

// MONGO

// SERVER
app.listen(4000, () => {
    console.log("Server running on port 4000 ");
});
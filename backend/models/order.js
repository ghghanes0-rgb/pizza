const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    items: Array,
    total: Number,
    name: String,
    address: String,
    phone: String,
    status: {
        type: String,
        default: "Pending"
    },
    payment: {
        type: String,
        default: "Cash on Delivery 💵"
    }
});

module.exports = mongoose.model("Order", orderSchema);
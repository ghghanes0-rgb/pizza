const mongoose = require("mongoose");

const pizzaSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    image: {
        type: String,
        required: false
    },

    description: {
        type: String,
        default: ""
    }
});

module.exports = mongoose.model("Pizza", pizzaSchema);
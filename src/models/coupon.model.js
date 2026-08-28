const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
    couponId: {
        type: Number,
        index: true
    },
    file: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: ["New", "Started", "Completed", "Failed"]
    }
}, { timestamps: true });

const Coupon = mongoose.model("Coupon", couponSchema);

module.exports = Coupon;
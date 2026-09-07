// const Coupon = require("../models/coupon.model");

// const getCoupons = async(req, res) => {
//     try {
//         const coupons = await Coupon.find();
//         return res.status(200).json({
//             success: true,
//             data: coupons
//         });
//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: "Something went wrong",
//             data: null
//         });
//     }
// };

// const getCouponById = async(req, res) => {
//     const { id } = req.params;

//     if (!/^\d+$/.test(id)) {
//         return res.status(400).json({
//             success: false,
//             message: "Invalid coupon id",
//             data: null
//         });
//     }

//     try {
//         const coupon = await Coupon.findOne({ couponId: Number(req.params.id) });

//         if (!coupon) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Coupon not found",
//                 data: null
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             message: "Coupon fetched successfully",
//             data: coupon
//         });
//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: "Something went wrong",
//             data: null
//         });
//     }
// };

// module.exports = {
//     getCoupons,
//     getCouponById
// };


const Coupon = require("../models/coupon.model");

// GET ALL COUPONS
const getCoupons = async(req, res) => {
    try {
        const coupons = await Coupon.find();

        return res.status(200).json({
            success: true,
            data: coupons
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
            data: null
        });
    }
};


// GET COUPON BY ID
const getCouponById = async(req, res) => {
    const { id } = req.params;

    // Coupon ID must be between 1 and 20
    if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 20) {
        return res.status(400).json({
            success: false,
            message: "Coupon ID must be an integer between 1 and 20",
            data: null
        });
    }

    try {
        const coupon = await Coupon.findOne({
            couponId: Number(id)
        });

        if (!coupon) {
            return res.status(404).json({
                success: false,
                message: "Coupon not found",
                data: null
            });
        }

        return res.status(200).json({
            success: true,
            message: "Coupon fetched successfully",
            data: coupon
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
            data: null
        });
    }
};


module.exports = {
    getCoupons,
    getCouponById
};
// let counter = 0;
// const coupons = [];

// // ✅ CREATE COUPON
// const createCoupon = (req, res) => {
//     try {
//         const { status } = req.body;
//         const file = req.file ? req.file.filename : null;

//         if (!file) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Coupon file is required",

//                 data: null
//             });
//         }

//         const validStatus = ["New", "Started", "Completed", "Failed"];
//         if (!validStatus.includes(status)) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Invalid status",

//                 data: null
//             });
//         }

//         const newCoupon = {
//             id: counter++,
//             file,
//             status
//         };

//         coupons.push(newCoupon);

//         return res.status(201).json({
//             success: true,
//             message: "Coupon created successfully",

//             data: newCoupon
//         });

//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: "Something went wrong",

//             data: null
//         });
//     }
// };

// // ✅ GET ALL
// const getAllCoupons = (req, res) => {
//     return res.status(200).json({
//         success: true,
//         message: "Coupons fetched successfully",

//         data: coupons
//     });
// };

// // ✅ GET BY ID
// const getCouponById = (req, res) => {
//     const id = Number(req.params.id);

//     if (!Number.isInteger(id)) {
//         return res.status(400).json({
//             success: false,
//             message: "Invalid coupon ID",

//             data: null
//         });
//     }

//     const coupon = coupons.find(c => c.id === id);

//     if (!coupon) {
//         return res.status(404).json({
//             success: false,
//             message: "Coupon not found",

//             data: null
//         });
//     }

//     return res.status(200).json({
//         success: true,
//         message: "Coupon fetched successfully",

//         data: coupon
//     });
// };

// // ✅ DELETE
// const deleteCoupon = (req, res) => {
//     const id = Number(
//         (req.body && req.body.id) ||
//         (req.query && req.query.id) ||
//         (req.params && req.params.id)
//     );

//     const index = coupons.findIndex(c => c.id === id);

//     if (index === -1) {
//         return res.status(404).json({
//             success: false,
//             message: "Coupon not found",

//             data: null
//         });
//     }

//     const deleted = coupons.splice(index, 1)[0];

//     return res.status(200).json({
//         success: true,
//         message: "Coupon deleted successfully",

//         data: deleted
//     });
// };

// module.exports = {
//     createCoupon,
//     getAllCoupons,
//     getCouponById,
//     deleteCoupon
// };



const Coupon = require("../models/coupon.model");
const fs = require("fs");
const path = require("path");

// ✅ CREATE
const createRecord = async(req, res) => {
    try {
        const { status } = req.body;
        const file = req.file ? req.file.filename : null;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "Coupon file is required",
                data: null
            });
        }

        const validStatus = ["New", "Started", "Completed", "Failed"];

        if (!validStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status. Allowed: New, Started, Completed, Failed",
                data: null
            });
        }

        // Find latest coupon ID
        const latestCoupon = await Coupon.findOne({
                couponId: { $exists: true }
            })
            .sort({ couponId: -1 })
            .select({ couponId: 1 })
            .lean();

        const couponId = latestCoupon ?
            latestCoupon.couponId + 1 :
            1;

        // ✅ Coupon ID must be between 1 and 20
        if (couponId < 1 || couponId > 20) {
            return res.status(400).json({
                success: false,
                message: "Maximum 20 coupons are allowed. Coupon ID must be between 1 and 20",
                data: null
            });
        }

        const record = await Coupon.create({
            couponId,
            file,
            status
        });

        return res.status(201).json({
            success: true,
            message: "Coupon created successfully",
            data: {
                id: record._id,
                couponId: record.couponId,
                response: "Coupon created successfully",
                file: record.file,
                status: record.status,
                createdAt: record.createdAt,
                updatedAt: record.updatedAt
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
            data: null
        });
    }
};


// ✅ DELETE
const deleteRecord = async(req, res) => {
    try {
        const id = Number(req.params.id);

        // ✅ Coupon ID must be 1 to 20
        if (!Number.isInteger(id) || id < 1 || id > 20) {
            return res.status(400).json({
                success: false,
                message: "Coupon ID must be an integer between 1 and 20",
                data: null
            });
        }

        const coupon = await Coupon.findOneAndDelete({
            couponId: id
        });

        if (!coupon) {
            return res.status(404).json({
                success: false,
                message: "Coupon not found",
                data: null
            });
        }

        // Remove associated upload
        if (coupon.file) {
            const uploadPath = path.join(
                __dirname,
                "..",
                "..",
                "uploads",
                coupon.file
            );

            try {
                await fs.promises.unlink(uploadPath);
            } catch (error) {
                if (error.code !== "ENOENT") {
                    console.error(
                        "Unable to delete coupon upload:",
                        error.message
                    );
                }
            }
        }

        return res.status(200).json({
            success: true,
            message: "Coupon deleted successfully",
            data: null
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
            data: null
        });
    }
};


// ✅ UPDATE
const updateRecord = async(req, res) => {
    try {
        const id = Number(req.params.id);
        const { status } = req.body || {};

        // ✅ Coupon ID must be 1 to 20
        if (!Number.isInteger(id) || id < 1 || id > 20) {
            return res.status(400).json({
                success: false,
                message: "Coupon ID must be an integer between 1 and 20",
                data: null
            });
        }

        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Status is required",
                data: null
            });
        }

        const validStatus = [
            "New",
            "Started",
            "Completed",
            "Failed"
        ];

        if (!validStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status. Allowed: New, Started, Completed, Failed",
                data: null
            });
        }

        const updated = await Coupon.findOneAndUpdate({ couponId: id }, { status }, {
            new: true,
            runValidators: true
        });

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: "Coupon not found",
                data: null
            });
        }

        return res.status(200).json({
            success: true,
            message: "Coupon updated successfully",
            data: {
                id: updated._id,
                couponId: updated.couponId,
                response: "Coupon updated successfully",
                file: updated.file,
                status: updated.status,
                createdAt: updated.createdAt,
                updatedAt: updated.updatedAt
            }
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
    createRecord,
    deleteRecord,
    updateRecord
};
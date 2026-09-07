const Coupon = require("../models/coupon.model");
const fs = require("fs");
const path = require("path");

// CREATE COUPON
const createRecord = async(req, res) => {
    try {
        const { status } = req.body;
        const file = req.file ? req.file.filename : null;

        // File validation
        if (!file) {
            return res.status(400).json({
                success: false,
                message: "Coupon file is required",
                data: null
            });
        }

        // Status validation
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

        // Find latest coupon ID
        const latestCoupon = await Coupon.findOne({
                couponId: { $exists: true }
            })
            .sort({ couponId: -1 })
            .select({ couponId: 1 })
            .lean();

        // Generate numeric coupon ID
        const couponId = latestCoupon ?
            Number(latestCoupon.couponId) + 1 :
            1;

        // Only 1 to 20 allowed
        if (couponId < 1 || couponId > 20) {
            return res.status(400).json({
                success: false,
                message: "Maximum 20 coupons are allowed",
                data: null
            });
        }

        // Create coupon
        const record = await Coupon.create({
            couponId: couponId,
            file: file,
            status: status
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
        console.error("Create coupon error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong",
            data: null
        });
    }
};


// DELETE COUPON
const deleteRecord = async(req, res) => {
    try {
        const id = Number(req.params.id);

        // ID validation
        if (!Number.isInteger(id) || id < 1 || id > 20) {
            return res.status(400).json({
                success: false,
                message: "Coupon ID must be an integer between 1 and 20",
                data: null
            });
        }

        // Find and delete coupon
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

        // Delete uploaded file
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
        console.error("Delete coupon error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong",
            data: null
        });
    }
};


// UPDATE COUPON
const updateRecord = async(req, res) => {
    try {
        const id = Number(req.params.id);
        const { status } = req.body || {};

        // ID validation
        if (!Number.isInteger(id) || id < 1 || id > 20) {
            return res.status(400).json({
                success: false,
                message: "Coupon ID must be an integer between 1 and 20",
                data: null
            });
        }

        // Status required
        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Status is required",
                data: null
            });
        }

        // Status validation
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

        // Update coupon
        const updated = await Coupon.findOneAndUpdate({ couponId: id }, { status: status }, {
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
        console.error("Update coupon error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong",
            data: null
        });
    }
};


// EXPORT
module.exports = {
    createRecord,
    deleteRecord,
    updateRecord
};
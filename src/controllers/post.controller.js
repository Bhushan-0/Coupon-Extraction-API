// const mongoose = require("mongoose");
// const Coupon = require("../models/coupon.model");
// const fs = require("fs");
// const path = require("path");

// const createRecord = async(req, res) => {
//     try {
//         const { status } = req.body;
//         const file = req.file ? req.file.filename : null;

//         if (!file) {
//             return res.status(400).json({
//                 success: false,
//                 error: "Coupon file is required"
//             });
//         }

//         const validStatus = ["New", "Started", "Completed", "Failed"];
//         if (!validStatus.includes(status)) {
//             return res.status(400).json({
//                 success: false,
//                 error: "Invalid status. Allowed: New, Started, Completed, Failed"
//             });
//         }

//         const record = await Coupon.create({
//             file,
//             status
//         });

//         res.status(201).json({
//             success: true,
//             message: "Coupon created successfully",
//             data: record
//         });
//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             error: "Something went wrong"
//         });
//     }
// };

// const deleteRecord = async(req, res) => {
//     try {
//         const id = (req.body && req.body.id) || (req.query && req.query.id) || (req.params && req.params.id);

//         if (!id) {
//             return res.status(400).json({
//                 success: false,
//                 error: "Coupon id is required"
//             });
//         }

//         const isObjectId = mongoose.Types.ObjectId.isValid(id);
//         const isNumericId = /^\d+$/.test(String(id));

//         if (!isObjectId && !isNumericId) {
//             return res.status(400).json({
//                 success: false,
//                 error: "Invalid coupon id"
//             });
//         }

//         const removed = isObjectId ?
//             await Coupon.findByIdAndDelete(id) :
//             await Coupon.findOneAndDelete({ _id: Number(id) });

//         if (!removed) {
//             return res.status(404).json({
//                 success: false,
//                 error: "Coupon  found"
//             });
//         }

//         if (removed.file) {
//             const uploadPath = path.join(__dirname, "..", "..", "uploads", removed.file);
//             try {
//                 if (fs.existsSync(uploadPath)) {
//                     fs.unlinkSync(uploadPath);
//                 }
//             } catch (e) {
//                 // ignore file delete errors
//             }
//         }

//         res.status(200).json({
//             success: true,
//             message: "Coupon deleted successfully",
//             data: removed
//         });
//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             error: "Something went wrong"
//         });
//     }
// };

// const updateRecord = async(req, res) => {
//     try {
//         const id = req.params.id;
//         const { status } = req.body;

//         const isObjectId = mongoose.Types.ObjectId.isValid(id);
//         const isNumericId = /^\d+$/.test(String(id));

//         if (!isObjectId && !isNumericId) {
//             return res.status(400).json({
//                 success: false,
//                 error: "Invalid coupon id"
//             });
//         }

//         if (!status) {
//             return res.status(400).json({
//                 success: false,
//                 error: "Status is required"
//             });
//         }

//         const validStatus = ["New", "Started", "Completed", "Failed"];
//         if (!validStatus.includes(status)) {
//             return res.status(400).json({
//                 success: false,
//                 error: "Invalid status. Allowed: New, Started, Completed, Failed"
//             });
//         }

//         const updated = isObjectId ?
//             await Coupon.findByIdAndUpdate(id, { status }, { new: true }) :
//             await Coupon.findOneAndUpdate({ _id: Number(id) }, { status }, { new: true });

//         if (!updated) {
//             return res.status(404).json({
//                 success: false,
//                 error: "Coupon not found"
//             });
//         }

//         res.status(200).json({
//             success: true,
//             message: "Coupon updated successfully",
//             data: updated
//         });
//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             error: "Something went wrong"
//         });
//     }
// };

// module.exports = {
//     createRecord,
//     deleteRecord,
//     updateRecord
// };




// const mongoose = require("mongoose");
// const Coupon = require("../models/coupon.model");
// const fs = require("fs");
// const path = require("path");

// // ✅ CREATE
// const createRecord = async(req, res) => {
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
//                 message: "Invalid status. Allowed: New, Started, Completed, Failed",
//                 data: null
//             });
//         }

//         const record = await Coupon.create({ file, status });

//         return res.status(201).json({
//             success: true,
//             message: "Coupon created successfully",
//             data: record
//         });

//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: "Something went wrong",
//             data: null
//         });
//     }
// };

// // ✅ DELETE
// const deleteRecord = async(req, res) => {
//     try {
//         const id =
//             (req.body && req.body.id) ||
//             (req.query && req.query.id) ||
//             (req.params && req.params.id);

//         if (!id) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Coupon id is required",
//                 data: null
//             });
//         }

//         const isObjectId = mongoose.Types.ObjectId.isValid(id);
//         const isNumericId = /^\d+$/.test(String(id));

//         if (!isObjectId && !isNumericId) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Invalid coupon id",
//                 data: null
//             });
//         }

//         const removed = isObjectId ?
//             await Coupon.findByIdAndDelete(id) :
//             await Coupon.findOneAndDelete({ _id: Number(id) });

//         if (!removed) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Coupon not found",
//                 data: null
//             });
//         }

//         // 🗑️ delete file
//         if (removed.file) {
//             const uploadPath = path.join(__dirname, "..", "..", "uploads", removed.file);
//             if (fs.existsSync(uploadPath)) {
//                 fs.unlinkSync(uploadPath);
//             }
//         }

//         return res.status(200).json({
//             success: true,
//             message: "Coupon deleted successfully",
//             data: removed
//         });

//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: "Something went wrong",
//             data: null
//         });
//     }
// };

// // ✅ UPDATE
// const updateRecord = async(req, res) => {
//     try {
//         const id = req.params.id;
//         const { status } = req.body;

//         const isObjectId = mongoose.Types.ObjectId.isValid(id);
//         const isNumericId = /^\d+$/.test(String(id));

//         if (!isObjectId && !isNumericId) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Invalid coupon id",
//                 data: null
//             });
//         }

//         if (!status) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Status is required",
//                 data: null
//             });
//         }

//         const validStatus = ["New", "Started", "Completed", "Failed"];
//         if (!validStatus.includes(status)) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Invalid status. Allowed: New, Started, Completed, Failed",
//                 data: null
//             });
//         }

//         const updated = isObjectId ?
//             await Coupon.findByIdAndUpdate(id, { status }, { new: true }) :
//             await Coupon.findOneAndUpdate({ _id: Number(id) }, { status }, { new: true });

//         if (!updated) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Coupon not found",
//                 data: null
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             message: "Coupon updated successfully",
//             data: updated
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
//     createRecord,
//     deleteRecord,
//     updateRecord
// };




const mongoose = require("mongoose");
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

        // const record = await Coupon.create({ file, status });

        // return res.status(201).json({
        //     success: true,
        //     message: "Coupon created successfully",

        //     data: {
        //         id: record._id,
        //         response: record._response,
        //         file: record.file,
        //         status: record.status,
        //         createdAt: record.createdAt,
        //         updatedAt: record.updatedAt
        //     }
        // });

        const latestCoupon = await Coupon.findOne({ couponId: { $exists: true } })
            .sort({ couponId: -1 })
            .select({ couponId: 1 })
            .lean();
        const couponId = latestCoupon ? latestCoupon.couponId + 1 : 1;
        const record = await Coupon.create({ couponId, file, status });

        return res.status(201).json({
            success: true,
            message: "Coupon created successfully",

            data: {
                id: record._id,

                // ✅ FIXED RESPONSE FIELD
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

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid coupon ID",

                data: null
            });
        }

        const coupon = await Coupon.findOneAndDelete({ couponId: id });

        if (!coupon) {
            return res.status(404).json({
                success: false,
                message: "Coupon not found",

                data: null
            });
        }

        // Remove the associated upload after the database record is deleted.
        if (coupon.file) {
            const uploadPath = path.join(__dirname, "..", "..", "uploads", coupon.file);
            try {
                await fs.promises.unlink(uploadPath);
            } catch (error) {
                if (error.code !== "ENOENT") {
                    console.error("Unable to delete coupon upload:", error.message);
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

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid coupon id",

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

        const validStatus = ["New", "Started", "Completed", "Failed"];
        if (!validStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status. Allowed: New, Started, Completed, Failed",

                data: null
            });
        }

        const updated = await Coupon.findOneAndUpdate({ couponId: id }, { status }, { new: true, runValidators: true });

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

                // ✅ FIXED RESPONSE FIELD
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
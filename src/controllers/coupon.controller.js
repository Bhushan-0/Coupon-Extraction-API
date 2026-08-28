let counter = 1;
const coupons = [];

// ✅ CREATE COUPON
const createCoupon = (req, res) => {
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
                message: "Invalid status",

                data: null
            });
        }

        const newCoupon = {
            id: counter++,
            file,
            status
        };

        coupons.push(newCoupon);

        return res.status(201).json({
            success: true,
            message: "Coupon created successfully",

            data: newCoupon
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong",

            data: null
        });
    }
};

// ✅ GET ALL
const getAllCoupons = (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Coupons fetched successfully",

        data: coupons
    });
};

// ✅ GET BY ID
const getCouponById = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid coupon ID",

            data: null
        });
    }

    const coupon = coupons.find(c => c.id === id);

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
};

// ✅ DELETE
const deleteCoupon = (req, res) => {
    const id = Number(
        (req.body && req.body.id) ||
        (req.query && req.query.id) ||
        (req.params && req.params.id)
    );

    const index = coupons.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Coupon not found",

            data: null
        });
    }

    const deleted = coupons.splice(index, 1)[0];

    return res.status(200).json({
        success: true,
        message: "Coupon deleted successfully",

        data: deleted
    });
};

module.exports = {
    createCoupon,
    getAllCoupons,
    getCouponById,
    deleteCoupon
};
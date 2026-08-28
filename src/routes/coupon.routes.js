const express = require("express");
const fs = require("fs");
const multer = require("multer");
const couponController = require("../controllers/coupon.controller");

const router = express.Router();
const uploadDir = "uploads/";

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only PNG, JPG, JPEG allowed"));
        }
    }
});

// router.get("/", couponController.getAllCoupons);

router.delete("/", couponController.deleteCoupon);

/**
 * @swagger
 * /api/coupons:
 *   post:
 *     summary: Create coupon
 *     tags: [Coupons]
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Coupon image file. Allowed formats are PNG, JPG, and JPEG.
 *               status:
 *                 type: string
 *                 enum: [New, Started, Completed, Failed]
 *                 example: New
 *     responses:
 *       201:
 *         description: Created
 */
router.post("/", upload.single("file"), couponController.createCoupon);

module.exports = router;



// const express = require("express");
// const router = express.Router();
// const couponController = require("../controllers/coupon.controller");

// router.post("/", couponController.createCoupon);
// router.get("/", couponController.getAllCoupons);
// router.get("/:id", couponController.getCouponById);
// router.delete("/", couponController.deleteCoupon);

// module.exports = router;
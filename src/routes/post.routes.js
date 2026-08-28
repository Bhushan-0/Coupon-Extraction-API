const express = require("express");
const upload = require("../middleware/upload");
const getController = require("../controllers/get.controller");
const postController = require("../controllers/post.controller");

const router = express.Router();

/**
 * @swagger
 * /api/coupons:
 *   get:
 *     summary: Get all coupons
 *     tags: [Coupons]
 *     responses:
 *       200:
 *         description: Coupons fetched successfully
 */
router.get("/", getController.getCoupons);

/**
 * @swagger
 * /api/coupons/{id}:
 *   get:
 *     summary: Get coupon by ID
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Coupon ID
 *     responses:
 *       200:
 *         description: Coupon fetched successfully
 *       400:
 *         description: Invalid coupon ID
 *       404:
 *         description: Coupon not found
 */
router.get("/:id", getController.getCouponById);

/**
 * @swagger
 * /api/coupons/{id}:
 *   delete:
 *     summary: Delete coupon
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Coupon deleted successfully
 *       400:
 *         description: Invalid coupon ID
 *       404:
 *         description: Coupon not found
 */
router.delete("/:id", postController.deleteRecord);

/**
 * @swagger
 * /api/coupons/{id}:
 *   put:
 *     summary: Update coupon by ID
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Coupon ID
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [New, Started, Completed, Failed]
 *                 example: Completed
 *     responses:
 *       200:
 *         description: Coupon updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Coupon not found
 */
router.put("/:id", postController.updateRecord);

/**
 * @swagger
 * /api/coupons:
 *   post:
 *     summary: Create coupon with file payload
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
 *                 description: Coupon file. Allowed formats are PNG, JPG, JPEG, and PDF.
 *               status:
 *                 type: string
 *                 enum: [New, Started, Completed, Failed]
 *                 example: New
 *     responses:
 *       201:
 *         description: Coupon created successfully
 *       400:
 *         description: Invalid payload
 */
router.post("/", upload.single("file"), postController.createRecord);

module.exports = router;
const express = require("express");
const getRoutes = require("./get.routes");
const postRoutes = require("./post.routes");

const router = express.Router();

router.use("/coupons", getRoutes);
router.use("/coupons", postRoutes);

module.exports = router;

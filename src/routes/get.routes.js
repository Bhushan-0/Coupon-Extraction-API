const express = require("express");
const getController = require("../controllers/get.controller");

const router = express.Router();

router.get("/:id", getController.getCouponById);

module.exports = router;
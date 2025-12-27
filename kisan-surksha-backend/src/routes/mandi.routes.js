const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/auth.middleware");
const {
  fetchCommodityPrices
} = require("../controllers/mandi.controller");

router.get("/commodity", fetchCommodityPrices);


module.exports = router;

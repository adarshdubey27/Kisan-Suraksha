const express = require("express");
const router = express.Router();

const upload = require("../config/multer");
const { verifyToken } = require("../middleware/auth.middleware");
const {
  uploadLeafImage
} = require("../controllers/disease.controller");

// Protected upload route
router.post(
  "/upload",
  verifyToken,
  upload.single("leaf"),
  uploadLeafImage
);

module.exports = router;

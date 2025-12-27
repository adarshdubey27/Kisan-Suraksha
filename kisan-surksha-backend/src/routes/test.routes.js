const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/auth.middleware");

router.get("/protected", verifyToken, (req, res) => {
  res.json({
    success: true,
    message: "Protected route accessed",
    user: req.user
  });
});

module.exports = router;

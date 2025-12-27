const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/auth.middleware");
const { 
  getProfile, 
  updateProfile, 
  updateProfileImage 
} = require("../controllers/profile.controller");

// All routes require authentication
router.get("/", verifyToken, getProfile);
router.put("/", verifyToken, updateProfile);
router.post("/image", verifyToken, updateProfileImage);

module.exports = router;
const express = require("express");
const router = express.Router();
const { fetchSchemes } = require("../controllers/schemes.controller");

// open route (no JWT)
router.get("/", fetchSchemes);

module.exports = router;

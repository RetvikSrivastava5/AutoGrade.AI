const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/auth.middleware.js");
const role = require("../middleware/role.middleware.js");

router.get(
  "/dashboard",
  protect,
  role("admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "Admin dashboard access granted"
    });
  }
);

module.exports = router;
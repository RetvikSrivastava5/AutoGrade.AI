const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

const {
  createResult,
  getAllResults,
  deleteResult
} = require("../controllers/result.controller");

/* =========================
   CREATE RESULT
========================= */
router.post(
  "/",
  protect,
  role("admin", "teacher"),   // ✅ allow both
  createResult
);

/* =========================
   GET ALL RESULTS
========================= */
router.get(
  "/",
  protect,
  role("admin", "teacher"),   // ✅ allow both
  getAllResults
);

/* =========================
   DELETE RESULT
========================= */
router.delete(
  "/:id",
  protect,
  role("admin"),   // only admin can delete
  deleteResult
);

module.exports = router;
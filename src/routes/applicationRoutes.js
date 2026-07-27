const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  getStats,
} = require("../controllers/applicationController");

// router.use runs authMiddleware for EVERY route defined below in this file.
// This means you can't hit any of these endpoints without a valid token.
router.use(authMiddleware);

router.get("/", getApplications);
router.post("/", createApplication);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);
router.get("/stats", getStats);

module.exports = router;

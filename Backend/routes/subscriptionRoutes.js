const express = require("express");

const {
  getSubscriptions,
  createSubscription,
  updateSubscription,
  deleteSubscription
} = require("../controllers/subscriptionsController");

const { protect } = require("../middleware/authmiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", protect, authorizeRoles("admin", "sales", "customer"), getSubscriptions);
router.post("/", protect, authorizeRoles("admin", "sales", "customer"), createSubscription);
router.put("/:id", protect, authorizeRoles("admin", "sales"), updateSubscription);
router.delete("/:id", protect, authorizeRoles("admin", "sales"), deleteSubscription);

module.exports = router;

const express = require("express");

const {
  getPlans,
  createPlan,
  updatePlan,
  deletePlan
} = require("../controllers/plansControllers");

const { protect } = require("../middleware/authmiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", protect, authorizeRoles("admin", "sales", "customer"), getPlans);
router.post("/", protect, authorizeRoles("admin"), createPlan);
router.put("/:id", protect, authorizeRoles("admin"), updatePlan);
router.delete("/:id", protect, authorizeRoles("admin"), deletePlan);

module.exports = router;

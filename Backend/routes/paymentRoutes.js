const express = require("express");

const {
  getPayments,
  createPayment,
  updatePayment,
  deletePayment
} = require("../controllers/paymentControllers");

const { protect } = require("../middleware/authmiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", protect, authorizeRoles("admin", "sales", "customer"), getPayments);
router.post("/", protect, authorizeRoles("admin", "sales", "customer"), createPayment);
router.put("/:id", protect, authorizeRoles("admin"), updatePayment);
router.delete("/:id", protect, authorizeRoles("admin"), deletePayment);

module.exports = router;
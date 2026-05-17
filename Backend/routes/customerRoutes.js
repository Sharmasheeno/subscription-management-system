const express = require("express");

const {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer
} = require("../controllers/customersController");

const { protect } = require("../middleware/authmiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", protect, authorizeRoles("admin", "sales", "customer"), getCustomers);
router.post("/", protect, authorizeRoles("admin", "sales"), createCustomer);
router.put("/:id", protect, authorizeRoles("admin"), updateCustomer);
router.delete("/:id", protect, authorizeRoles("admin"), deleteCustomer);

module.exports = router;
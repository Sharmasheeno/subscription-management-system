

const express = require("express");

const {
  getServices,
  createService,
  updateService,
  deleteService
} = require("../controllers/servicesControllers");

const { protect } = require("../middleware/authmiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get(
  "/",
  protect,
  authorizeRoles("admin", "sales", "customer"),
  getServices
);
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  createService
);
router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  updateService
);
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteService
);

module.exports = router;



const express = require("express");

const {
  getUsers,
  assignRole
} = require("../controllers/userController");

const { protect } = require("../middleware/authmiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", protect, authorizeRoles("admin"), getUsers);
router.put("/:id/role", protect, authorizeRoles("admin"), assignRole);

module.exports = router;
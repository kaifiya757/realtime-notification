const express = require("express");
const router = express.Router();

const {
  createNotification,
  getNotifications,
} = require("../controllers/notificationController");

router.post("/", createNotification);
router.get("/:userId", getNotifications);

module.exports = router;
const { markAsRead } = require("../controllers/notificationController");

router.put("/:id/read", markAsRead);
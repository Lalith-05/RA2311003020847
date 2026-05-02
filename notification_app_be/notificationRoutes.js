const express = require("express");
const router = express.Router();

const {
    createNotification,
    getNotifications,
    getUnreadNotifications,
    markAsRead
} = require("./notificationController");

// POST
router.post("/notifications", createNotification);

// GET all
router.get("/notifications", getNotifications);

// GET unread
router.get("/notifications/unread", getUnreadNotifications);

// PATCH read
router.patch("/notifications/:id/read", markAsRead);

module.exports = router;
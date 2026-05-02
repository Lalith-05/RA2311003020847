const Log = require("../logging_middleware/logger");

let notifications = [];
let idCounter = 1;

// Create notification
function createNotification(req, res) {
    try {
        const { userId, type, message } = req.body;

        const newNotification = {
            id: idCounter++,
            userId,
            type,
            message,
            isRead: false,
            createdAt: new Date()
        };

        notifications.push(newNotification);

        Log("backend", "info", "controller", "Notification created");

        res.status(201).json(newNotification);

    } catch (err) {
        Log("backend", "error", "controller", err.message);
        res.status(500).json({ error: "Error creating notification" });
    }
}

// Get all notifications
function getNotifications(req, res) {
    Log("backend", "info", "controller", "Fetching all notifications");
    res.json(notifications);
}

// Get unread notifications
function getUnreadNotifications(req, res) {
    const unread = notifications.filter(n => !n.isRead);

    Log("backend", "info", "controller", "Fetching unread notifications");

    res.json(unread);
}

// Mark as read
function markAsRead(req, res) {
    const id = parseInt(req.params.id);

    const notification = notifications.find(n => n.id === id);

    if (!notification) {
        Log("backend", "warn", "controller", "Notification not found");
        return res.status(404).json({ error: "Not found" });
    }

    notification.isRead = true;

    Log("backend", "info", "controller", "Notification marked as read");

    res.json(notification);
}

module.exports = {
    createNotification,
    getNotifications,
    getUnreadNotifications,
    markAsRead
};
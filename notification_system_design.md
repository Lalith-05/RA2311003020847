# Notification System Design

## Stage 1: API Design

The system is designed to manage notifications for users such as students. The following APIs are defined:

### 1. Get All Notifications
GET /notifications

Returns all notifications of a user.

---

### 2. Create Notification
POST /notifications

Creates a new notification.

Request Body:
{
  "userId": 101,
  "type": "Placement",
  "message": "New job opportunity available"
}

---

### 3. Mark Notification as Read
PATCH /notifications/{id}/read

Marks a notification as read.

---

### 4. Get Unread Notifications
GET /notifications/unread

Returns only unread notifications.

---

### Real-time Updates

To provide instant updates, WebSockets can be used.  
Whenever a new notification is created, it is pushed directly to the client without requiring refresh.
## Stage 2: Database Design

### Database Choice: PostgreSQL

PostgreSQL is chosen because it supports structured data, indexing, and scalability.

### Table: notifications

- id (UUID, Primary Key)
- userId (Integer)
- type (String)
- message (Text)
- isRead (Boolean)
- createdAt (Timestamp)

### Issues at Scale

As the system grows:
- Query performance slows down
- Large number of unread notifications
- Increased load on database

### Solutions

- Add indexing on userId and isRead
- Use pagination for large data
- Introduce caching using Redis
## Stage 3: Query Optimization

### Given Query

SELECT * FROM notifications
WHERE userId = 1042 AND isRead = false
ORDER BY createdAt DESC;

### Problem

- Full table scan if no index
- Sorting large data is slow

### Optimized Solution

CREATE INDEX idx_user_read_created
ON notifications(userId, isRead, createdAt DESC);

### Why Not Index Everything?

Adding too many indexes:
- Slows down inserts
- Uses extra memory

## Stage 4: Performance Optimization

### Problem

Each page load queries database for unread notifications.

### Solutions

1. Use Redis cache for unread notifications
2. Implement pagination
3. Use lazy loading
4. Use WebSockets instead of polling

This reduces database load and improves response time.

## Stage 5: System Design Improvement

### Current Problem

Notifications are sent sequentially:

for each user:
  send_email()
  save_to_db()
  push_notification()

This is slow and unreliable.

### Improved Solution

Use a message queue like RabbitMQ.

1. Add notifications to queue
2. Worker processes handle:
   - database save
   - email sending
   - push notification

### Benefits

- Asynchronous processing
- Better scalability
- Retry mechanism for failures

## Stage 6: Priority Notifications

Notifications are ranked based on importance and recency.

### Example Weights

- Placement = High
- Results = Medium
- Events = Low

### Approach

score = (priority weight) + (recent timestamp factor)

Sort notifications based on score and show top N.

### Optimization

Use a min-heap to efficiently maintain top N notifications.
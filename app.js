const express = require("express");
const dotenv = require("dotenv");
const schedulerRoutes = require("./vehicle_maintenance_scheduler/schedulerRoutes");
const notificationRoutes = require("./notification_app_be/notificationRoutes");
dotenv.config();

const app = express();
app.use(express.json());


app.use("/api", notificationRoutes);
app.use("/api", schedulerRoutes);

app.listen(3000, () => {
    console.log("Server started on port 3000");
});
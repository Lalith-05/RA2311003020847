const express = require("express");
const axios = require("axios");
const { selectVehicles } = require("./scheduler");
const Log = require("../logging_middleware/logger");
const { getAuthToken } = require("../config/auth");

const router = express.Router();

router.get("/schedule", async (req, res) => {
    try {
        const token = await getAuthToken();

        Log("backend", "info", "route", "Fetching depots");

        const depotsRes = await axios.get(
            "http://20.207.122.201/evaluation-service/depots",
            {
                headers: { Authorization: `Bearer ${token}` }
            }
        );

        Log("backend", "info", "route", "Fetching vehicles");

        const vehiclesRes = await axios.get(
            "http://20.207.122.201/evaluation-service/vehicles",
            {
                headers: { Authorization: `Bearer ${token}` }
            }
        );

        const depots = depotsRes.data.depots;
        const vehicles = vehiclesRes.data.vehicles;

        const output = [];

        for (let depot of depots) {
            Log("backend", "debug", "service", `Processing depot ${depot.ID}`);

            const maxImpact = selectVehicles(vehicles, depot.MechanicHours);

            output.push({
                depotId: depot.ID,
                maxImpact
            });
        }

        res.json({ output });

    } catch (err) {
        Log("backend", "error", "handler", err.message);
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router;
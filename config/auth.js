const axios = require("axios");
require("dotenv").config();

async function getAuthToken() {
    try {
        const payload = {
            email: process.env.EMAIL,
            name: process.env.NAME,
            rollNo: process.env.ROLLNO,
            accessCode: process.env.ACCESS_CODE,
            clientID: process.env.CLIENT_ID,
            clientSecret: process.env.CLIENT_SECRET
        };

        // 🔍 Debug — see EXACT values being sent
        console.log("AUTH PAYLOAD:", payload);

        const res = await axios.post(
            "http://20.207.122.201/evaluation-service/auth",
            payload
        );

        console.log("AUTH SUCCESS");

        return res.data.access_token;

    } catch (err) {
        console.error(
            "AUTH FAILED:",
            err.response?.data || err.message
        );
        return null; // important so app doesn't crash
    }
}

module.exports = { getAuthToken };
const axios = require("axios");
const { getAuthToken } = require("../config/auth");

async function Log(stack, level, pkg, message) {
    try {
        const token = await getAuthToken();
        await axios.post(
            "http://20.207.122.201/evaluation-service/logs",
            {
                stack: stack,
                level: level,
                package: pkg,
                message: message
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
    } catch (error) {
        console.error("Logging failed:", error.message);
    }
}
module.exports = Log;
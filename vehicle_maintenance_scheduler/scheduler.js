const Log = require("../logging_middleware/logger");

function selectVehicles(tasks, capacity) {
    Log("backend", "info", "service", "Starting optimization");

    const n = tasks.length;
    const dp = Array(n + 1).fill().map(() => Array(capacity + 1).fill(0));

    for (let i = 1; i <= n; i++) {
        const { Duration, Impact } = tasks[i - 1];
        for (let w = 0; w <= capacity; w++) {
            if (Duration <= w) {
                dp[i][w] = Math.max(
                    Impact + dp[i - 1][w - Duration],
                    dp[i - 1][w]
                );
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }

    Log("backend", "info", "service", "Optimization done");

    return dp[n][capacity];
}

module.exports = { selectVehicles };
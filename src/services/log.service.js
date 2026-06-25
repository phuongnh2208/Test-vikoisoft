const fs = require("fs/promises");
const path = require("path");

const LOG_FILE = path.join(__dirname, "../../data/notification.log");

function logNotificationResult(orderId, status, errorMessage = null) {
  const line = JSON.stringify({
    orderId,
    status, 
    error: errorMessage,
    time: new Date().toISOString(),
  }) + "\n";

  fs.appendFile(LOG_FILE, line)
    .catch((err) => {
        console.error("Log write failed:", err.message);
    });
    
}

module.exports = { logNotificationResult };
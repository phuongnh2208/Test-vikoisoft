const { shiftNotification } = require("../queue/notification.queue");
const { sendEmail } = require("../services/email.service");
const { logNotificationResult } = require("../services/log.service");

const BATCH_SIZE = 10; 

async function handleOne(notification) {
  try {
    await sendEmail(notification);
    logNotificationResult(notification.orderId, "SUCCESS");
  } catch (err) {
    logNotificationResult(notification.orderId, "FAILED", err.message);
  }
}

async function processBatch() {
  const batch = [];

  while (batch.length < BATCH_SIZE) {
    const notification  = shiftNotification();
    if (!notification ) break;
    batch.push(notification );
  }

  if (batch.length === 0) return;

  await Promise.all(batch.map(handleOne));
}

async function startNotificationWorker() {
  setInterval(() => {
    processBatch().catch((err) => {
      console.error("Worker error:", err.message);
    });
  }, 200); 
}


module.exports = { startNotificationWorker };
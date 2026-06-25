const queue = [];

function pushNotification(notification) {
    queue.push({
      orderId: notification.orderId,
      email: notification.email,
      status: notification.status,
      createdAt: new Date().toISOString(),
    });
  }

  function shiftNotification() {
    return queue.shift() || null;
  }
  function getQueueSize() {
    return queue.length;
  }

module.exports = { pushNotification, shiftNotification, getQueueSize };
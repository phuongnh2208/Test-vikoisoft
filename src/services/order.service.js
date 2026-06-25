const {orders, getCurrentID, incrementID} =require("../../data/orders");
const { pushNotification } = require("../queue/notification.queue");

function createOrder ({ user_id, items, note}) {
    const newOrder = {
        id: getCurrentID(),
        user_id,
        items,
        note: note || null,
        createdAt: new Date()
    };
    incrementID();
    orders.push(newOrder);

    pushNotification({
        orderId: newOrder.id,
        email: `user${user_id}@example.com`, 
        status: "created",
      });
      
    return newOrder;
}

function getOrders(){
    return orders;
}


module.exports = { createOrder, getOrders};
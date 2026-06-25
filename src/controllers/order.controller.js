const { createOrder, getOrders } = require ("../services/order.service");

function store(req, res) {
    const order = createOrder (req.body);
    return res.status(201).json({
        success: true,
        data: order
    })
}

function index(req, res) {
    const orders = getOrders();
    return res.status(200).json({
        success: true, 
        data: orders
    })
}
module.exports = { store, index }
const express = require ("express");
const orderRoute = require ("./src/routes/order.router")
const mockRouter = require("./src/mock/user");
const { startNotificationWorker } = require("./src/workers/notification.worker");

const app = express();
app.use(express.json());
app.use("/api", orderRoute);
app.use("/mock", mockRouter); 
startNotificationWorker();

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

module.exports = app;
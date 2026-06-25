const express = require ("express")
const router = express.Router();
const { store, index } = require ("../controllers/order.controller");
const { validatorCreateOrder } = require ("../middlewares/validate.middleware");
const { index: reportIndex} = require ( "../controllers/report.controller");

router.get("/orders", index);
router.post ("/orders", validatorCreateOrder, store);
router.get("/report", reportIndex);
module.exports = router;
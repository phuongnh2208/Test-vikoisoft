const express = require ("express");
const router = express.Router();

router.get("/external/:userId", async (req, res) => {
    const delay = Math.floor(Math.random()*3000) + 2000;
    await new Promise(r => setTimeout(r, delay));
    const stats = {
        1: { activity_count: 42 },
        2: { activity_count: 31 },
        3: { activity_count: 17 }
    };

    const userId = Number(req.params.userId);
    res.json(stats[userId] || { activity_count: 0 });

})

module.exports = router;
const router = require("express").Router();
const db = require("../db");

router.post("/", async (req, res) => {
  const { user_id, item_id, channel } = req.body;

  await db.query(
    "INSERT INTO subscriptions (user_id, item_id, channel) VALUES (1,2,3)",
    [user_id, item_id, channel]
  );

  res.json({ message: "Subscribed successfully" });
});

module.exports = router;

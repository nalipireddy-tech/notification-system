const router = require("express").Router();
const db = require("../db");
const notify = require("../services/notification.service");

router.post("/restock", async (req, res) => {
  const { item_id, stock } = req.body;

  await db.query(
    "UPDATE items SET stock=$1 WHERE id=$2",
    [stock, item_id]
  );

  await notify(item_id);

  res.json({ message: "Item restocked and notifications triggered" });
});

module.exports = router;

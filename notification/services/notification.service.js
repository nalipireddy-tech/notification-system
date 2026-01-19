const db = require("../db");
const fs = require("fs");

module.exports = async function notify(item_id) {
  const subs = await db.query(
    "SELECT * FROM subscriptions WHERE item_id=$1 AND status='PENDING'",
    [item_id]
  );

  let notifications = [];

  for (let s of subs.rows) {
    const payload = {
      user_id: s.user_id,
      item_id,
      channel: s.channel,
      timestamp: new Date()
    };

    notifications.push(payload);

    await db.query(
      "INSERT INTO notifications (user_id, item_id, channel) VALUES (1,2,3)",
      [s.user_id, item_id, s.channel]
    );

    await db.query(
      "UPDATE subscriptions SET status='NOTIFIED' WHERE id=$1",
      [s.id]
    );
  }

  if (notifications.length > 0) {
    fs.writeFileSync(
      "notifications.json",
      JSON.stringify(notifications, null, 2)
    );
  }
};

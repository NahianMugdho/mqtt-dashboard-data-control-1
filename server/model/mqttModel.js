const db = require('../config/db');

const Mqtt = {
  getAllData: async () => {
    const [rows] = await db.query("SELECT * FROM temperature_logs ORDER BY timestamp ASC");
    return rows;
  },

  getDataByTopic: async (topic) => {
    const [rows] = await db.query("SELECT * FROM temperature_logs WHERE topic = ? ORDER BY timestamp ASC", [topic]);
    return rows;
  }
};

module.exports = Mqtt;

const express = require('express');
const cors = require('cors');
const mqttRoutes = require('./routes/routes');
const { sendCommand } = require('./mqttClient');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
// API endpoints for buttons
app.post('/api/control/:cmd', (req, res) => {
  const cmd = req.params.cmd;

  if (!['0', '1', 'q'].includes(cmd)) {
    return res.status(400).json({ error: 'Invalid command. Use 0, 1, or q.' });
  }

  sendCommand(cmd);
  res.json({ message: `Command ${cmd} sent successfully` });
});
app.use('/api/mqtt', mqttRoutes);

app.listen(PORT, () => {
  console.log(`[server] Running on http://localhost:${PORT}`);
});

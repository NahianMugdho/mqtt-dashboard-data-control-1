const mqtt = require('mqtt');
const fs = require('fs');

const BROKER = 'mqtts://localhost:8883';
const USERNAME = 'admin';
const PASSWORD = 'StrongPassword123';
const CONTROL_TOPIC = 'control/ultraX';

const options = {
  clientId: 'js_admin',
  username: USERNAME,
  password: PASSWORD,
  ca: fs.readFileSync('server.crt'),
  rejectUnauthorized: true
};

const client = mqtt.connect(BROKER, options);

client.on('connect', () => {
  console.log('[admin] Connected to MQTT broker');
});

client.on('error', (err) => {
  console.error('[admin] MQTT error:', err);
});

const sendCommand = (cmd) => {
  client.publish(CONTROL_TOPIC, cmd, { qos: 1, retain: true }, (err) => {
    if (err) {
      console.error('[admin] Publish error:', err);
    } else {
      console.log(`[admin] Sent control command: ${cmd}`);
    }
  });
};

module.exports = { sendCommand };

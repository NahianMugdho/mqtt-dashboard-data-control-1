const Mqtt = require('../model/mqttModel');

const getAllData = async (req, res) => {
  try {
    const data = await Mqtt.getAllData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err });
  }
};

const getDataByTopic = async (req, res) => {
  try {
    const topic = req.params.topic;
    const data = await Mqtt.getDataByTopic(topic);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err });
  }
};

module.exports = { getAllData, getDataByTopic };

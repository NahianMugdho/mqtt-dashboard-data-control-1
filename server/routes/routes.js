const express = require('express');
const router = express.Router();
const { getAllData, getDataByTopic } = require('../controller/mqttController');

router.get('/all', getAllData);
router.get('/topic/:topic', getDataByTopic);

module.exports = router;

import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const MqttChart = () => {
  const [allData, setAllData] = useState([]);
  const [topicData, setTopicData] = useState([]);

  // Replace with your backend URLs
  const ALL_URL = 'http://localhost:5000/api/mqtt/all';
  const TOPIC_URL = 'http://localhost:5000/api/mqtt/topic/ultraX2';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const allRes = await axios.get(ALL_URL);
        const topicRes = await axios.get(TOPIC_URL);

        setAllData(allRes.data);
        setTopicData(topicRes.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();

    // Optional: auto-refresh every 5 seconds
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);

  }, []);

  const formatChartData = (data) => ({
    labels: data.map(d => new Date(d.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: 'Payload',
        data: data.map(d => Number(d.payload)),
        fill: false,
        borderColor: 'rgba(75,192,192,1)',
        tension: 0.4 // makes curve smooth
      }
    ]
  });

  return (
    <div>
      <h2>All Data</h2>
      <Line data={formatChartData(allData)} />

      <h2>Topic "ultraX2"</h2>
      <Line data={formatChartData(topicData)} />
    </div>
  );
};

export default MqttChart;

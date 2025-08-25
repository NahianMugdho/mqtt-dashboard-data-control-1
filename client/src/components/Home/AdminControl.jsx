import React from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/control';

const AdminControl = () => {
  const sendCommand = async (cmd) => {
    try {
      const res = await axios.post(`${API_BASE}/${cmd}`);
      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert('Failed to send command');
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">MQTT Admin Control</h2>
      <button
        className="bg-green-600 text-white px-4 py-2 rounded mr-2"
        onClick={() => sendCommand('1')}
      >
        Start Sensors (1)
      </button>
      <button
        className="bg-red-600 text-white px-4 py-2 rounded mr-2"
        onClick={() => sendCommand('0')}
      >
        Stop Sensors (0)
      </button>
      <button
        className="bg-gray-600 text-white px-4 py-2 rounded"
        onClick={() => sendCommand('q')}
      >
        Quit (q)
      </button>
    </div>
  );
};

export default AdminControl;

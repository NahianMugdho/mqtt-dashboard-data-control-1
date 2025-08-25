import React from 'react';
import MqttChart from './mqttChart';
import AdminControl from './AdminControl';


const Home = () => {
    return (
        <div>
           
            <div> 
                
                <MqttChart></MqttChart></div>

                <div><AdminControl></AdminControl> </div>
            
        </div>
    );
};

export default Home;
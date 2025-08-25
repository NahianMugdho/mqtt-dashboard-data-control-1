# sensor_py_controlled.py
import time, random, sys
import paho.mqtt.client as mqtt

BROKER = "localhost"
PORT = 8883
TOPIC = "ultraX"
CONTROL_TOPIC = "control/ultraX"   # <-- Admin sends 1/0 here
STATUS_TOPIC = "ultraX"

# Username & Password
USERNAME = "admin"
PASSWORD = "StrongPassword123"
client_id = "py_sensor_001"

# Flag to control publishing
start_flag = False

# ==============================
# MQTT client setup
# ==============================
client = mqtt.Client(client_id=client_id, clean_session=False)

# TLS
client.tls_set(ca_certs="server.crt")  # use server certificate
client.tls_insecure_set(False)

# Username/password
client.username_pw_set(USERNAME, PASSWORD)

# LWT
client.will_set(STATUS_TOPIC, payload="Sensor 001 offline", qos=1, retain=True)

# ==============================
# Callbacks
# ==============================
def on_connect(c, userdata, flags, rc):
    print("[sensor] connected, rc=", rc)
    # Subscribe to admin control topic
    c.subscribe(CONTROL_TOPIC, qos=1)

def on_message(c, userdata, msg):
    global start_flag
    payload = msg.payload.decode()
    if payload == "1":
        start_flag = True
        print("[sensor] START command received")
    elif payload == "0":
        start_flag = False
        print("[sensor] STOP command received")
    
    else:
        print(f"[sensor] Unknown control message: {payload}")


client.on_connect = on_connect
client.on_message = on_message

# ==============================
# Connect & start loop
# ==============================
client.connect(BROKER, PORT)
client.loop_start()

try:
    i = 1
    while True:
        if start_flag:
            temp = 20 + random.random() * 10  # 20-30 C
            payload = f"{temp:.2f}"
            # Every 5th message: QoS 1 retained
            if i % 5 == 0:
                client.publish(TOPIC, payload, qos=1, retain=True)
                print(f"[sensor] Published QoS1 retained: {payload}")
            else:
                client.publish(TOPIC, payload, qos=1, retain=False)
                print(f"[sensor] Published QoS1: {payload}")
            i += 1
        time.sleep(2)
except KeyboardInterrupt:
    print("\n[sensor] stopping (normal disconnect).")
finally:
    client.loop_stop()
    client.disconnect()
    sys.exit(0)

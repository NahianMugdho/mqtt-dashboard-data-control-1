import paho.mqtt.client as mqtt
import time, sys

# ==============================
# MQTT config
# ==============================
BROKER = "localhost"
PORT = 8883
CONTROL_TOPIC = "control/ultraX"  # <-- changed: admin publishes to control topic
client_id = "py_admin"
# Username & Password
USERNAME = "admin"
PASSWORD = "StrongPassword123"

admin_client = mqtt.Client(client_id=client_id, clean_session=True)

# Set TLS
admin_client.tls_set(ca_certs="server.crt")  # self-signed certificate
admin_client.tls_insecure_set(False)         # verify properly

# Set username/password
admin_client.username_pw_set(USERNAME, PASSWORD)

# ==============================
# Callbacks (optional for Admin)
# ==============================
def on_connect(client, userdata, flags, rc):
    if rc == 0:
        print("[admin] Connected to MQTT broker")
    else:
        print(f"[admin] Failed to connect, return code {rc}")

admin_client.on_connect = on_connect

# Connect to broker
admin_client.connect(BROKER, PORT)
admin_client.loop_start()

try:
    while True:
        cmd = input("Enter 1 to start sensors, 0 to stop sensors, q to quit: ")
        if cmd == "q":
            break
        elif cmd in ["0", "1"]:
            # Publish to control topic
            admin_client.publish(CONTROL_TOPIC, payload=cmd, qos=1, retain=True)
            print(f"[admin] Sent control command: {cmd}")
        else:
            print("Invalid input. Use 1, 0, or q.")
except KeyboardInterrupt:
    print("\n[admin] stopping...")
finally:
    admin_client.loop_stop()
    admin_client.disconnect()
    sys.exit(0)

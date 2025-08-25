import paho.mqtt.client as mqtt
import pymysql
import time, sys, datetime

# ==============================
# MySQL config
# ==============================
MYSQL_HOST = "localhost"
MYSQL_USER = "root"
MYSQL_PASSWORD = ""
MYSQL_DB = "mqtt_demo"

mysql_conn = pymysql.connect(
    host=MYSQL_HOST,
    user=MYSQL_USER,
    password=MYSQL_PASSWORD,
    database=MYSQL_DB
)
cursor = mysql_conn.cursor()
print("[monitor] Connected to MySQL")

# ==============================
# MQTT config
# ==============================
BROKER =  "localhost"
PORT = 8883
TOPIC = "ultraX"
STATUS_TOPIC = "ultraX"
client_id = "py_monitor_mongo"
# Username & Password
USERNAME = "admin"
PASSWORD = "StrongPassword123"
mqtt_client = mqtt.Client(client_id=client_id, clean_session=True)
# Set TLS
mqtt_client.tls_set(ca_certs="server.crt")  # self-signed certificate
mqtt_client.tls_insecure_set(False)  # because it's self-signed

# Set username/password
mqtt_client.username_pw_set(USERNAME, PASSWORD)
# ==============================
# MQTT Callbacks
# ==============================
def on_connect(c, userdata, flags, rc):
    if rc == 0:
        print("[monitor] Connected to MQTT broker")
        c.subscribe(TOPIC, qos=2)
        c.subscribe(STATUS_TOPIC, qos=1)
    else:
        print(f"[monitor] Failed to connect, return code {rc}")

def on_message(c, userdata, msg):
    topic = msg.topic
    payload = msg.payload.decode()
    qos = msg.qos
    timestamp = datetime.datetime.now()
    print(f"[monitor] RECV {topic} | qos={qos} | payload={payload}| timestamp={timestamp}")

    doc = {
        "topic": topic,
        "payload": payload,
        "qos": qos,
        "timestamp": timestamp
    }
    try:
        sql = "INSERT INTO temperature_logs (topic, payload, qos, timestamp) VALUES (%s, %s, %s, %s)"
        cursor.execute(sql, (topic, payload, qos, timestamp))
        mysql_conn.commit()
    except Exception as e:
        print("[monitor] MongoDB insert error:", e)

# ==============================
# Main
# ==============================
mqtt_client.on_connect = on_connect
mqtt_client.on_message = on_message

mqtt_client.connect(BROKER, PORT)
mqtt_client.loop_start()

try:
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    print("\n[monitor] stopping...")
finally:
    mqtt_client.loop_stop()
    mqtt_client.disconnect()
    cursor.close()
    mysql_conn.close()

    sys.exit(0)

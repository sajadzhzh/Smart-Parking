import paho.mqtt.client as mqtt
import json

client = mqtt.Client(
    callback_api_version=mqtt.CallbackAPIVersion.VERSION2,
    client_id="smartparking_python_subscriber"
)

broker = "broker.hivemq.com"
port = 1883


def on_connect(client, userdata, flags, reason_code, properties):
    print("Connection result:", reason_code)

    if reason_code == 0:
        print("Connected to MQTT Broker!")
        client.subscribe("smartparking/demo/parking/#")
        print("Subscribed to parking topics!")

def on_message(client, userdata, message):
    data = json.loads(message.payload.decode())
    print("Topic:", message.topic)
    print(f"Parking ID: {data['parking_id']}")
    print(f"Distance: {data['distance']}")
    print(f"Status: {data['status']}")
    print("-------------------------")

client.on_connect = on_connect
client.on_message = on_message
client.connect(broker, port, keepalive=60)
client.loop_forever()
import time
import random
import paho.mqtt.client as mqtt

# MQTT Broker Details
BROKER = "test.mosquitto.org"
PORT = 1883

# Topics
TOPIC_TEMP = "eshwari/room/temperature"
TOPIC_LIGHT = "eshwari/room/light"
TOPIC_MOTION = "eshwari/room/motion"

# Connect to MQTT
client = mqtt.Client()
client.connect(BROKER, PORT, 60)

print("Virtual Sensors Started... Publishing Data")

while True:
    # Simulated sensor values
    temperature = round(random.uniform(24.0, 32.0), 1)
    light = random.randint(20, 100)
    motion = random.choice(["Motion Detected", "No Motion"])

    # Publish values
    client.publish(TOPIC_TEMP, temperature)
    client.publish(TOPIC_LIGHT, light)
    client.publish(TOPIC_MOTION, motion)

    # Console display
    print(f"Temperature: {temperature} °C | Light: {light}% | Motion: {motion}")

    time.sleep(2)


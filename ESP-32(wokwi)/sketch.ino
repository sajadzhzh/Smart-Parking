#include <WiFi.h>
#include <PubSubClient.h>

int trigPins[4] = {18, 19, 21, 22};
int echoPins[4] = {34, 35, 32, 33};
float parkingDistances[4];

const char* ssid = "Wokwi-GUEST";
const char* password = "";

WiFiClient espClient;
PubSubClient mqttClient(espClient);

void setup() {
  Serial.begin(115200);

  for (int i = 0; i < 4; i++) {
    pinMode(trigPins[i], OUTPUT);
    pinMode(echoPins[i], INPUT);
  }


  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
  }

  Serial.println("WiFi Connected!");
  Serial.println(WiFi.localIP());

  mqttClient.setServer("broker.hivemq.com", 1883);
}

void loop() {

  while (!mqttClient.connected()) {
    reconnect();
    delay(2000);
  }

  mqttClient.loop();

  for (int i = 0; i < 4; i++) {

    float parking = readDistance(trigPins[i], echoPins[i]);

    parkingDistances[i] = parking;

    String status;
    String payload;
    String topic = "smartparking/demo/parking/" + String(i + 1);

    if (parkingDistances[i] == 0) {
      status = "ERROR";
    } else if (parkingDistances[i] <= 30) {
      status = "OCCUPIED";
    } else {
      status = "AVAILABLE";
    }

    payload = "{\"parking_id\":" + String(i + 1)
              + ",\"distance\":" + String(parkingDistances[i], 2)
              + ",\"status\":\"" + status + "\"}";

    Serial.print("topic: ");
    Serial.println(topic);

    Serial.print("payload: ");
    Serial.println(payload);

    if (mqttClient.publish(topic.c_str(), payload.c_str())) {
      Serial.println("Message Published");
    } else {
      Serial.println("Publish failed");
    }

    delay(500);
  }

  delay(5000);
}

float readDistance(int trigPin, int echoPin) {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(10);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  unsigned long duration = pulseIn(echoPin, HIGH);

  if (duration == 0) {
    return 0;
  }

  float distance = duration * 0.0343 / 2;

  return distance;
}

boolean reconnect() {

  if (mqttClient.connect("smartparking_esp32_01")) {
    Serial.println("MQTT Connected!");
    return true;
  } else {
    Serial.println("MQTT DID NOT Connected!");
    return false;
  }

}
# Smart Parking IoT System

A real-time Smart Parking Management System built with ESP32, Ultrasonic Sensors, MQTT, Python, FastAPI, SQLite, and Next.js.

The system detects parking space occupancy, collects sensor data through MQTT, stores parking events, and updates the web dashboard in real time using WebSockets.

## Features

- Real-time parking space monitoring
- ESP32 and HC-SR04 sensor simulation using Wokwi
- MQTT communication through HiveMQ
- Python MQTT subscriber
- FastAPI backend
- SQLite database for parking records
- Real-time updates using WebSockets
- Interactive parking dashboard
- Parking history with server-side filtering and pagination
- Analytics and statistics
- System status monitoring
- Responsive Persian RTL interface

## Architecture

```text
ESP32 + HC-SR04 Sensors
          |
          | MQTT
          v
      HiveMQ Broker
          |
          v
   Python MQTT Subscriber
          |
          | HTTP POST
          v
      FastAPI Backend
         /      \
        v        v
     SQLite   WebSocket
                 |
                 v
           Next.js Frontend
```

## Tech Stack

| Component | Technology |
|---|---|
| IoT Simulation | Wokwi |
| Microcontroller | ESP32 |
| Sensors | HC-SR04 |
| Messaging | MQTT |
| MQTT Broker | HiveMQ |
| Subscriber | Python |
| Backend | FastAPI |
| ORM | SQLAlchemy |
| Database | SQLite |
| Real-time | WebSocket |
| Frontend | Next.js |
| UI Library | React |
| Language | TypeScript |
| Charts | Recharts |
| Icons | Lucide React |

## Application Pages

### Dashboard
Displays real-time parking status, parking space visualization, statistics, and recent activity.

### History
Provides parking event history with server-side filtering and pagination.

### Analytics
Displays parking statistics, event charts, and individual parking space information.

### Settings
Displays parking information, API health status, latest received event, and system information.

## IoT Configuration

The project uses four ultrasonic sensors.

| Parking Slot | TRIG | ECHO |
|---|---:|---:|
| 1 | 18 | 34 |
| 2 | 19 | 35 |
| 3 | 21 | 32 |
| 4 | 22 | 33 |

- Wi-Fi: `Wokwi-GUEST`
- MQTT Broker: `broker.hivemq.com`
- MQTT Port: `1883`
- Occupied Threshold: `30 cm`
- MQTT Topic: `smartparking/demo/parking/{id}`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API health check |
| POST | `/parking/update` | Update parking status |
| GET | `/parking/slots` | Get current parking slots |
| GET | `/parking/records/` | Get parking history |
| GET | `/analytics/overview` | Get general statistics |
| GET | `/analytics/slots` | Get slot statistics |
| GET | `/analytics/timeline` | Get timeline statistics |
| WebSocket | `/ws/parking` | Real-time parking updates |

## Installation and Running

The project consists of separate components:

1. FastAPI Backend
2. Python MQTT Subscriber
3. ESP32 Simulation
4. Next.js Frontend

### Frontend

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Backend

Install the required Python packages:

```bash
pip install -r requirements.txt
```

Run the FastAPI application using Uvicorn:

```bash
uvicorn <module_path>:app --reload
```

### MQTT Subscriber

Install its Python dependencies and run the subscriber entry point.

Make sure the MQTT subscriber is connected to HiveMQ and configured to forward received messages to the FastAPI backend.

### ESP32 Simulation

Run the ESP32 simulation using Wokwi.

Make sure the MQTT configuration and topic match the subscriber configuration.

## Database

The application uses SQLite with two main models:

- `ParkingSlot`: Stores the latest status and distance of each parking slot.
- `ParkingRecord`: Stores historical parking events.

## Notes

- The project was developed and tested using Wokwi.
- The occupancy threshold is configured in the ESP32 code.
- Parking information in the Settings page is currently static.
- Sensor online status is inferred from received events; a heartbeat mechanism can improve this in future versions.
- Localhost URLs are development defaults.

## Future Improvements

- Sensor heartbeat monitoring
- Database-driven parking configuration
- Production deployment
- Automated testing
- Enhanced security and MQTT authentication

## Project Status

**Completed and tested.**

The complete data flow from simulated sensors to the real-time web dashboard has been implemented and tested.
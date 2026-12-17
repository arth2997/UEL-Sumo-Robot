# 🤖 UEL Sumo Autonomous Robot

### Autonomous Robotics Project | University of East London (UEL)

An autonomous Sumo Robot developed as part of the Robotics EWP(Extended Work Project) at the University of East London.

The robot uses BBC Micro\:bit V2, DFRobot micro\:Driver, an HC-SR04+ ultrasonic sensor and infrared sensors to detect opponents, navigate the sumo arena and perform autonomous movements.

## 🚀 Project Features

- Autonomous robot movement
- Opponent detection using ultrasonic sensing
- Object distance measurement
- IR-based arena boundary detection
- Automatic attack behaviour
- Reverse-left and reverse-right searching
- Automatic boundary escape
- Dual DC motor control

## 🛠️ Technologies & Hardware

- Microsoft MakeCode
- JavaScript
- BBC Micro\:bit V2
- DFRobot micro\:Driver
- HC-SR04+ Ultrasonic Sensor
- Infrared (IR) Sensor
- DC Gear Motors

## 📂 Repository Structure

| File / Folder   | Description                                |
| --------------- | ------------------------------------------ |
| `main.js`       | Main autonomous robot program              |
| `README.md`     | Project overview and documentation         |
| `components.md` | Hardware components and their functions    |
| `wiring.md`     | Hardware wiring and connections            |
| `testing/`      | Individual hardware testing programs       |
| `images/`       | Robot photographs                          |
| `videos/`       | Robot demonstration and competition videos |

## 🧪 Hardware Testing

Individual testing programs are included in the `testing/` folder.

- **IR Sensor Testing:** Boundary detection using Micro\:bit pin P0.
- **Distance Sensor Testing:** HC-SR04+ ultrasonic sensor using P1 (TRIG) and P2 (ECHO).
- **Motor Testing:** Testing DC motor movement through the DFRobot micro\:Driver.

## ⚙️ Working Principle

The BBC Micro\:bit V2 acts as the main controller of the robot.

1. The IR sensor monitors the sumo arena boundary.
2. The ultrasonic sensor measures the distance to nearby opponents.
3. When no opponent is detected, the robot performs searching movements.
4. When an opponent is detected within the programmed attack distance, the robot moves forward to attack.
5. When a boundary is detected, the robot performs an automatic escape manoeuvre.

## 📸 Project Gallery

Photographs of the robot, hardware setup and development are available in the [Images Folder](images/).

## 🎥 Project Demonstrations

Sample demonstration and competition videos are available in the [Videos Folder](videos/).

## 🔧 Hardware Documentation

- [Hardware Components](components.md)
- [Wiring Connections](wiring.md)
- [Hardware Testing Programs](testing/)

## 📌 Project Status

- **Hardware Development:** Completed
- **Software Implementation:** Completed
- **Hardware Testing:** Completed
- **Project Documentation:** Completed

## 🎓 Developed At

**University of East London (UEL)**

Robotics EWP Project

**Programme:** MSc Computer Science

**Programming Language:** JavaScript

**Development Platform:** Microsoft MakeCode

---

*This project demonstrates practical experience in robotics, embedded systems, sensor integration, motor control and autonomous programming.*

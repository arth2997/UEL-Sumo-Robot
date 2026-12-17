# 🔌 UEL AI Sumo Robot – Complete Wiring Connections

## 1. Main Controller

**BBC Micro\:bit V2**

- Micro\:bit V2 is directly connected to the DFRobot micro\:Driver expansion board.
- The Micro\:bit controls the sensors and motor driver through programmed GPIO pins.

## 2. IR Sensor Connections

**Purpose:** White boundary detection.

| IR Sensor Wire | DFRobot micro\:Driver Pin |
| -------------- | ------------------------- |
| VCC            | Sensor power supply       |
| GND            | GND                       |
| OUT            | P0                        |

**Jumper Wires:** Female-to-Female jumper wires.

## 3. Ultrasonic Sensor Connections

**Sensor:** HC-SR04+

**Purpose:** Opponent detection and distance measurement.

| HC-SR04+ Wire | DFRobot micro\:Driver Pin |
| ------------- | ------------------------- |
| VCC           | Sensor power supply       |
| GND           | GND                       |
| TRIG          | P1                        |
| ECHO          | P2                        |

**Jumper Wires:** Female-to-Female jumper wires.

No external voltage divider or additional resistors were used in the submitted project setup.

## 4. DC Motor Connections

**Motor Controller:** DFRobot micro\:Driver

| Motor          | Connection |
| -------------- | ---------- |
| Left DC Motor  | M1         |
| Right DC Motor | M2         |

- Each DC motor has two wires.
- Both motors are connected directly to their respective motor output terminals.
- Motor direction is controlled through the JavaScript program.

**Wire Type:** DC motor connecting wires.

## 5. Power Supply Connections

- Battery is connected to the DFRobot motor driver's power input.
- The motor driver supplies power to the connected motors.
- Micro\:bit and sensors receive power through their respective board connections.
- Common ground connections are maintained.

## 6. Jumper Wires and Hardware Accessories

| Wire / Component              | Usage              |
| ----------------------------- | ------------------ |
| Female-to-Female jumper wires | Sensor connections |
| DC motor wires                | Motor connections  |
| Battery power wires           | Power supply       |
| DFRobot micro\:Driver         | Motor control      |
| BBC Micro\:bit V2             | Main controller    |

## 7. Micro\:bit GPIO Pin Configuration

| GPIO Pin | Connected Component | Function             |
| -------- | ------------------- | -------------------- |
| P0       | IR Sensor OUT       | Boundary detection   |
| P1       | HC-SR04+ TRIG       | Ultrasonic trigger   |
| P2       | HC-SR04+ ECHO       | Distance measurement |

## 8. Motor Control Configuration

The DFRobot micro\:Driver controls two DC motors:

- M1 – Left motor
- M2 – Right motor

The JavaScript program controls motor direction and speed to perform autonomous movement, searching, attacking and boundary escape.

## 9. Project Hardware Summary

- BBC Micro\:bit V2
- DFRobot micro\:Driver
- HC-SR04+ Ultrasonic Distance Sensor
- IR Sensor
- Two DC Gear Motors
- Robot Chassis
- Battery Power Supply
- Female-to-Female Jumper Wires

## Project Information

**Project:** UEL  Sumo Robot

**Institution:** University of East London (UEL)

**Programme:** MSc Computer Science

**Project:** Robotics EWP(Extended Word Programe)(Placement)

**Programming Language:** JavaScript

**Development Platform:** Microsoft MakeCode

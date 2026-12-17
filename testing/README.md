# 🧪 Hardware Testing – UEL AI Sumo Robot

This folder contains individual testing programs developed to test the hardware components of the autonomous Sumo Robot.

## 1. IR Sensor Testing
**File:** `ir_sensor_test.js`

- Tests the IR sensor connected to Micro:bit pin P0.
- Reads digital sensor values.
- Displays sensor readings on the Micro:bit LED display.
- Used to test arena boundary detection.

## 2. Distance Sensor Testing
**File:** `distance_sensor_test.js`

- Tests the HC-SR04+ ultrasonic sensor.
- Uses P1 as the TRIG pin and P2 as the ECHO pin.
- Measures the distance to nearby objects.
- Displays distance readings for testing opponent detection.

## 3. Motor Testing
**File:** `motor_test.js`

- Tests the DFRobot micro:Driver motor controller.
- Checks both DC motors connected to M1 and M2.
- Tests forward, backward and turning movements.
- Verifies motor stopping and movement control.

## Testing Purpose

Individual hardware testing helps verify that the sensors and motors operate correctly before integrating them into the main autonomous robot program.

**Project:** UEL AI Sumo Robot  
**Institution:** University of East London  
**Controller:** BBC Micro:bit V2  
**Programming Language:** JavaScript  
**Platform:** Microsoft MakeCode

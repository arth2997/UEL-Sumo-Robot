# 🤖 Hardware Components – UEL AI Sumo Robot

## Project Overview

This document describes the hardware components used to develop the Autonomous Sumo Robot as part of the Robotics EWP project at the University of East London (UEL).

The robot is designed to detect opponents, measure distances, navigate a sumo arena, and perform autonomous attack and escape movements using sensors and programmed decision-making.

## 1. BBC Micro:bit V2

**Purpose: Main Microcontroller**

- Acts as the brain of the robot.
- Executes the JavaScript program developed using Microsoft MakeCode.
- Receives information from the ultrasonic and IR sensors.
- Processes sensor readings and makes movement decisions.
- Sends control signals to the DFRobot Motor Driver.

## 2. DFRobot Motor Driver
Extenstion LInk For Use in Makercode=github:lewfer/mb-motors
If Use This Driver Make Sure Use THis Extenstion
For Using Extention Open Makercode and then Find Extention tool in left side click it then in the serch paste this link and select the extention 

**Purpose: Motor Control**

- Controls the robot's DC motors.
- Receives movement commands from the BBC Micro:bit.
- Controls motor direction and movement.
- Supports forward, backward, left and right movements.
- Allows the robot to perform autonomous searching, attacking and escaping actions.

## 3. Ultrasonic Distance Sensor (HC-SR04)

**Purpose: Opponent Detection**

- Measures the distance between the robot and nearby objects.
- Detects opponents within the sensor's detection range.
- Provides distance readings to the Micro:bit.
- Helps the robot identify nearby opponents and initiate attack movements.

## 4. Infrared (IR) Sensors

**Purpose: Arena Boundary Detection**

- Detect changes in surface reflection.
- Detect the boundary markings of the sumo arena.
- Help prevent the robot from leaving the competition area.
- Provide sensor information for automatic escape and direction correction.

## 5. DC Gear Motors

**Purpose: Robot Movement**

- Provide mechanical movement to the robot.
- Enable forward and backward movement.
- Allow left and right turns.
- Operate through the DFRobot Motor Driver.

## 6. Robot Chassis

**Purpose: Wooden Structure**

- Provides the main body and structure of the robot.
- Supports the Micro:bit, motor driver, sensors and motors.
- Holds the electronic components securely.
- Provides a stable platform for robot movement.

## 7. Battery / Power Supply

**Purpose: Electrical Power**

- Supplies electrical power to the robot.
- Provides power for the motor driver and motors.
- Supports the operation of the electronic components.
- Enables the robot to operate independently during testing.

---

## Component Summary

| Component | Main Function |
|---|---|
| BBC Micro:bit V2 | Processing and control |
| DFRobot Motor Driver | Motor direction and control |
| HC-SR04 Ultrasonic Sensor | Opponent detection |
| IR Sensors | Arena boundary detection |
| DC Gear Motors | Robot movement |
| Robot Chassis | Wooden structure |
| Battery / Power Supply | Electrical power |

## Overall Working Principle

The autonomous Sumo Robot uses the BBC Micro:bit V2 as its main controller.

The ultrasonic sensor measures the distance to nearby objects to identify potential opponents. IR sensors monitor the arena surface and help detect boundary markings.

Based on the sensor readings, the Micro:bit executes programmed decision-making logic and sends movement commands to the DFRobot Motor Driver.

The robot can search for opponents, move towards detected targets, perform attack movements and execute escape manoeuvres when a boundary is detected.

## Technologies Used

- Microsoft MakeCode
- JavaScript
- BBC Micro:bit V2
- DFRobot Motor Driver
- Ultrasonic and Infrared Sensors

## Project Information

**Project Name:** UEL  Sumo Robot

**Institution:** University of East London (UEL)

**Programme:** MSc Computer Science

**Project:** Robotics EWP

**Programming Language:** JavaScript

**Development Platform:** Microsoft MakeCode

---

*Developed as part of the Robotics EWP project at the University of East London.*

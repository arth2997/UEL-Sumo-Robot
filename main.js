/**
 * WHITE BOUNDARY = 0
 */
// First Open Maker COde ANd then Create new project And then go to extention ANd in the serch paste this Link github:lewfer/mb-motors the select that extention 
// after select extention paste this code to makercode.
// SEARCH FOR 1 SECOND
function searchForOpponent () {
    // REVERSE LEFT
    backwardLeft(reverseSpeed)
    basic.pause(250)
    stopRover()
    if (checkOpponent()) {
        return
    }
    if (pins.digitalReadPin(DigitalPin.P0) == boundaryValue) {
        escapeBoundary()
        return
    }
    // LOOK LEFT
    turnLeft(searchSpeed)
    basic.pause(150)
    stopRover()
    if (checkOpponent()) {
        return
    }
    if (pins.digitalReadPin(DigitalPin.P0) == boundaryValue) {
        escapeBoundary()
        return
    }
    // REVERSE RIGHT
    backwardRight(reverseSpeed)
    basic.pause(250)
    stopRover()
    if (checkOpponent()) {
        return
    }
    if (pins.digitalReadPin(DigitalPin.P0) == boundaryValue) {
        escapeBoundary()
        return
    }
    // LOOK RIGHT
    turnRight(searchSpeed)
    basic.pause(150)
    stopRover()
    if (checkOpponent()) {
        return
    }
    if (pins.digitalReadPin(DigitalPin.P0) == boundaryValue) {
        escapeBoundary()
        return
    }
    // FINAL REVERSE
    backward(reverseSpeed)
    basic.pause(200)
    stopRover()
}
// TURN LEFT
function turnLeft (speed: number) {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Reverse, speed)
    motor.MotorRun(motor.Motors.M2, motor.Dir.Reverse, speed)
}
// ULTRASONIC SENSOR
function getDistance () {
    pins.digitalWritePin(DigitalPin.P1, 0)
    control.waitMicros(2)
    pins.digitalWritePin(DigitalPin.P1, 1)
    control.waitMicros(10)
    pins.digitalWritePin(DigitalPin.P1, 0)
    duration = pins.pulseIn(
        DigitalPin.P2,
        PulseValue.High,
        25000
    )
if (duration > 0) {
        return Math.idiv(duration, 58)
    }
    return 999
}
// MOTOR STOP
function stopRover () {
    motor.motorStopAll()
}
// REVERSE
function backward (speed: number) {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Reverse, speed)
    motor.MotorRun(motor.Motors.M2, motor.Dir.Forward, speed)
}
// REVERSE LEFT CURVE
function backwardLeft (speed: number) {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Reverse, speed)
    motor.MotorRun(motor.Motors.M2, motor.Dir.Forward, Math.idiv(speed, 2))
}
// TURN RIGHT
function turnRight (speed: number) {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Forward, speed)
    motor.MotorRun(motor.Motors.M2, motor.Dir.Forward, speed)
}
// WHITE BOUNDARY ESCAPE
function escapeBoundary () {
    stopRover()
    basic.pause(100)
    backward(reverseSpeed)
    basic.pause(450)
    stopRover()
    basic.pause(100)
    turnRight(searchSpeed)
    basic.pause(550)
    stopRover()
    basic.pause(100)
}
// FORWARD ATTACK
function forward (speed: number) {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Reverse, speed)
    motor.MotorRun(motor.Motors.M2, motor.Dir.Reverse, speed)
}
// REVERSE RIGHT CURVE
function backwardRight (speed: number) {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Reverse, Math.idiv(speed, 2))
    motor.MotorRun(motor.Motors.M2, motor.Dir.Forward, speed)
}
// CHECK OPPONENT DURING SEARCH
function checkOpponent () {
    if (pins.digitalReadPin(DigitalPin.P0) == boundaryValue) {
        return false
    }
    distance = getDistance()
    return distance >= 1 && distance <= attackDistance
}
let distance = 0
let attackDistance = 0
let searchSpeed = 0
let reverseSpeed = 0
let boundaryValue = 0
let duration = 0
boundaryValue = 1
reverseSpeed = 55
searchSpeed = 45
let attackSpeed = 99
attackDistance = 30
distance = 999
// STARTUP
stopRover()
basic.showIcon(IconNames.Happy)
basic.pause(500)
// INITIAL FORWARD MOVEMENT: 0.5 SECOND
for (let index = 0; index < 5; index++) {
    if (pins.digitalReadPin(DigitalPin.P0) == boundaryValue) {
        escapeBoundary()
        break;
    }
    forward(searchSpeed)
    basic.pause(100)
}
stopRover()
// MAIN SUMO PROGRAM
basic.forever(function () {
    // WHITE BOUNDARY FIRST
    if (pins.digitalReadPin(DigitalPin.P0) == boundaryValue) {
        escapeBoundary()
    } else {
        distance = getDistance()
        // OPPONENT FOUND: ATTACK
        if (distance >= 1 && distance <= attackDistance) {
            forward(attackSpeed)
        } else {
            // NO OPPONENT: SEARCH
            searchForOpponent()
        }
    }
    basic.pause(30)
})

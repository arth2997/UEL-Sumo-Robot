// ================================
// TURN LEFT
// ================================
function turnLeft () {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Forward, 100)
    motor.motorStop(motor.Motors.M2)
}
// ================================
// ULTRASONIC DISTANCE
// ================================
function getDistance () {
    let time = 0
    pins.digitalWritePin(DigitalPin.P13, 0)
    control.waitMicros(2)
    pins.digitalWritePin(DigitalPin.P13, 1)
    control.waitMicros(10)
    pins.digitalWritePin(DigitalPin.P13, 0)
    if (time == 0) {
        return 999
    }
    return Math.idiv(time, 58)
}
// ================================
// BACKWARD
// ================================
function backward () {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Reverse, 100)
    motor.MotorRun(motor.Motors.M2, motor.Dir.Forward, 100)
}
// ================================
// TURN RIGHT
// ================================
function turnRight () {
    motor.MotorRun(motor.Motors.M2, motor.Dir.Forward, 100)
    motor.motorStop(motor.Motors.M1)
}
// ================================
// STOP
// ================================
function stopRobot () {
    motor.motorStopAll()
}
// ================================
// FORWARD
// ================================
function forward () {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Forward, 100)
    motor.MotorRun(motor.Motors.M2, motor.Dir.Reverse, 100)
}
let distance = 0
let ir = 0
// ================================
// START
// ================================
stopRobot()
basic.showIcon(IconNames.Happy)
basic.pause(1000)
// ================================
// AUTONOMOUS SUMO
// ================================
basic.forever(function () {
    // Read IR sensor
    ir = pins.digitalReadPin(DigitalPin.P2)
    // Read ultrasonic
    distance = getDistance()
    // ----------------------------
    // 1. EDGE DETECTED
    // ----------------------------
    // ----------------------------
    // 2. OPPONENT DETECTED
    // ----------------------------
    // ----------------------------
    // 3. SEARCH
    // ----------------------------
    if (ir == 0) {
        backward()
        basic.pause(300)
        turnRight()
        basic.pause(400)
    } else if (distance <= 25) {
        forward()
        basic.pause(100)
    } else {
        turnRight()
        basic.pause(100)
    }
})

function stop () {
    motor.motorStop(motor.Motors.M1)
    motor.motorStop(motor.Motors.M2)
}
input.onButtonPressed(Button.A, function () {
    forward()
})
input.onButtonPressed(Button.B, function () {
    stop()
})
function forward () {
    motor.MotorRun(motor.Motors.M1, motor.Dir.Reverse, 100)
    motor.MotorRun(motor.Motors.M2, motor.Dir.Reverse, 100)
}

let distance = 0
basic.forever(function () {
    pins.digitalWritePin(DigitalPin.P1, 0)
    control.waitMicros(2)
    pins.digitalWritePin(DigitalPin.P1, 1)
    control.waitMicros(10)
    pins.digitalWritePin(DigitalPin.P1, 0)
    let duration = pins.pulseIn(
        DigitalPin.P2,
        PulseValue.High,
        25000
    )
if (duration > 0) {
        distance = Math.idiv(duration, 58)
        basic.showNumber(distance)
    } else {
        basic.showString("N")
    }
    basic.pause(300)
})

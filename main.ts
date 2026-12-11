basic.forever(function () {
    if (input.lightLevel() < 100) {
        basic.showString("HOLA")
    } else {
        basic.showString("ADIOS")
    }
})

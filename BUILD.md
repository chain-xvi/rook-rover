# Rook Mini · Connections and first run

[Start the 29-step 3D assembly](https://chain-xvi.github.io/rook-rover/#step-1) · [Step list](ASSEMBLY.md) · [First screw](https://chain-xvi.github.io/rook-rover/#step-2) · [Servo wiring](https://chain-xvi.github.io/rook-rover/#step-14)

[Model](https://chain-xvi.github.io/rook-rover/#model) · [Order checklist](PARTS.md) · [Mechanical steps](MECHANICS.md) · [Shopping and assembly prompt](docs/prompt.txt)

**Reference firmware only.** A complete kit has yet to be verified. Obtain its connector diagram, battery and charger ratings, fastener list and programming instructions before assembly. Require a factory harness. Never infer a plug's polarity from its shape or wire colour.

## 1. Assemble with power disconnected

Follow the [mechanical sequence](MECHANICS.md). Match the controller to the [Freenove pinout](https://github.com/Freenove/Freenove_ESP32_S3_WROOM_Board/blob/main/ESP32S3_Pinout.png) and the [firmware](src/main.cpp). These are logical endpoints for the proposed board. The actual plug positions and power ratings must come from the selected kit.

| From | To | Check |
|---|---|---|
| Camera ribbon | Dedicated camera socket | Verify contact side and latch with power off |
| GPIO 38 | Left servo signal | 3.3 V logic, 50 Hz PWM |
| GPIO 40 | Right servo signal | Same signal requirements |
| GPIO 42 | Removable arm link to controller GND | Open at boot, internal pull-up. Never apply 5 V |
| Protected pack | Matching switched power module input | Exact pack voltage, chemistry, polarity and keyed connector |
| Regulated servo branch | Both servo supply and return pins | 5 V target only for compatible units. Verify both peak loads together and the harness current rating |
| Controller supply branch | Approved board power input | Verify voltage and USB isolation with vendor. Keep motor current out of board pins |
| Common return | Controller GND and both servo grounds | Signal reference shared across power branches |
| Matched charger | Specified pack charging port | Use the supplied charging procedure with drive power off |

See [Adafruit's servo supply guidance](https://learn.adafruit.com/using-servos-with-circuitpython/hardware) and [Pololu's servo signal overview](https://www.pololu.com/blog/16/electrical-characteristics-of-servos-and-introduction-to-the-servo-control-interface). If any voltage, peak load or contact is unknown, leave power off. A kit with a different board or DC motor driver needs its own mapping and firmware.

## 2. Test the camera by itself

Disconnect the drive supply and battery. Leave the arm link open. For a confirmed compatible Freenove board, connect only its programming USB port using a data cable. Run these commands from the repository with PlatformIO installed.

```sh
pio run
pio run --target upload
pio device monitor --baud 115200
```

Check camera and PSRAM initialization. Move a red object across the frame. The reported x coordinate should increase from left to right. While disarmed, send `b` with background in the centre and `t` with the target filling the central 16 × 16 patch. These samples train a simple colour classifier. One sample alone or two similar samples inhibit motion. Send `r` or reset to restore red. Samples are volatile.

## 3. Verify wheel control

1. Disconnect USB before fitting the onboard supply unless the kit explicitly supports simultaneous inputs. With the switch off, connect the checked leads and secure the rover with wheels raised. Follow the vendor's charging and startup procedure.
2. Start with the arm link open. Both wheels should remain stationary. If either creeps, switch off and calibrate the corresponding neutral pulse in `src/main.cpp`. The prototype starts at 1500 µs. Verify direction and adjust signed offsets for mirrored motors.
3. Once the board has observed an open link, close it with the supplied connector. The camera reads 160 × 120 pixels. At 80–2399 matching pixels the expected commands are right wheel only for x below 64, both for 64–95, and left only above 95. Remove the target and open the arm link. Test both stop conditions separately.
4. At 2400 pixels, too few pixels, or a processing interval above 300 ms, the controller requests neutral. This is a software command. Keep the physical switch accessible. Cut drive power if any test fails.
5. On a clear, level floor away from drops, run one short supervised follow test. Record motion after the target disappears. Switch off drive power, disconnect as directed by the kit manual, then inspect the mounts. The camera cannot measure distance or guarantee collision avoidance.

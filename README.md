# Rook · 01

**[Explore the rover in 3D](https://chain-xvi.github.io/rook-rover/) · [Parts](PARTS.md) · [Wiring and first run](BUILD.md) · [Controller](include/track.h)**

<img src="docs/rook.png" alt="3D concept of a small orange rover with camera and front range sensor" width="520">

Can a €50 rover follow a red ball across the floor without a laptop or remote control?

The ESP32-S3 reads a 160 × 120 image, finds the horizontal center of red pixels and checks the distance in front. It commands one short burst on the left, right or both motors. If the target disappears, the range is invalid or an obstacle is within 30 cm, it withholds motor power.

**Pre-build.** Firmware compiled and desktop tests passed. The chassis, sensor alignment, voltage under load and stopping distance still need physical testing. The render is a layout concept. €50 is a sourcing target including delivery.

## Run before buying

On a Mac or Linux machine with a C++ compiler, run the synthetic input tests from the project root.

```sh
c++ -std=c++11 -Iinclude tests/controller.cpp -o /tmp/rook-test
/tmp/rook-test
```

With [PlatformIO Core](https://docs.platformio.org/en/latest/core/installation/index.html) installed, run `pio run` to compile the firmware. Read [the preflight steps](BUILD.md) before applying motor power.

## First field test

1. Place one red target against a neutral background. Verify that left and right correspond to the camera view.
2. Roll the target slowly across a level, enclosed floor. Log the wheel commands.
3. Hide the target and then try a cardboard barrier. Film a ruler alongside the run to measure the gap after coasting.

The detector measures color, not shape. Red clothes or several red objects can fool it. A single forward beam misses side obstacles and drops. Keep the motor switch within reach.

## Site

GitHub Pages serves `docs/`. The viewer and static fallback use the same procedural model in `design/model.js`. After editing, run `npm ci && npm run build && npm run render`. The [Three.js license](docs/THREE-LICENSE.txt) applies to the bundled renderer.

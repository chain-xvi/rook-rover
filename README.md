# Rook Mini · 01

[Start the 29-step 3D assembly](https://chain-xvi.github.io/rook-rover/#step-1) · [Step list](ASSEMBLY.md) · [First screw](https://chain-xvi.github.io/rook-rover/#step-2) · [Servo wiring](https://chain-xvi.github.io/rook-rover/#step-14)

Use **Fit parts** to seat a screw and washer, **Trace cable** to follow each lead, **X-ray** to see hidden parts, and **A** or **B** to inspect each endpoint. Each step has its own link. Physical socket positions and cable colours are illustrative until the kit is confirmed.

[3D model with scale](https://chain-xvi.github.io/rook-rover/#model) · [Parts](PARTS.md) · [Mechanical drawings](MECHANICS.md) · [Wiring](BUILD.md) · [Ordering prompt](#ordering-prompt)

<img src="docs/rook.png" alt="Rook Mini concept with a 20 mm scale bar" width="520">

[Project website](https://chain-xvi.github.io/rook-rover/) · [Build log](https://chain-xvi.github.io/rook-rover/#log)

**Plug-and-play design target · €50 delivered · complete kit unverified.** Rook Mini aims to follow a coloured target on a clear floor using onboard vision. The earlier €48.47 selection omitted essential mechanical parts, tools and power. Use the checklist below before ordering.

The 3D concept shows a factory chassis with an integral skid, two driven wheels, a protected pack, a switched harness and a removable camera tray. Every part and tool must come in the order. The exact kit determines the final fasteners, wiring and firmware. The Freenove prototype has passed desktop tests only. It cannot measure distance, avoid arbitrary obstacles or detect drops.

## Ordering prompt

[Copy on the site](https://chain-xvi.github.io/rook-rover/#prompt) · [Raw text](https://chain-xvi.github.io/rook-rover/prompt.txt)

<!--PROMPT-->

```text
Find a complete, programmable Rook Mini robot on Amazon.nl. Deliver to the Netherlands by 29 December 2026 for €50 maximum including VAT and shipping. Check the existing basket for duplicates. The €48.47 selection is incomplete.

Website https://chain-xvi.github.io/rook-rover/
3D https://chain-xvi.github.io/rook-rover/#model
3D assembly https://chain-xvi.github.io/rook-rover/#step-1
Step list https://github.com/chain-xvi/rook-rover/blob/main/ASSEMBLY.md
GitHub https://github.com/chain-xvi/rook-rover
Parts https://github.com/chain-xvi/rook-rover/blob/main/PARTS.md
Assembly https://github.com/chain-xvi/rook-rover/blob/main/BUILD.md
Mounts https://github.com/chain-xvi/rook-rover/blob/main/MECHANICS.md

Assume I own zero parts or tools. Prefer one tiny, plug-and-play kit for autonomous camera-based colour tracking. Aim for an 80 × 92 mm base. Simple screws and plugs only. No fabrication, soldering, loose wires or reused supplies.

Match every part in the assembled, exploded and module views to a box contents entry or order line. Check all 29 steps, including hidden hardware, B1–B4, T1–T4, WL and WR. Explain any kit differences.
- Finished chassis, controller tray, board clips, camera bracket, two motor mounts and rear skid.
- Two driven wheels with tyres, matching hubs, shafts or horns, retaining screws and two continuous servos or geared motors with driver.
- Programmable controller, camera, ribbon, connectors, prewired harnesses and power distribution. Prefer Freenove FNK0085 ESP32-S3. Explain firmware changes for alternatives.
- Protected onboard battery, holder, switch, regulator if needed, compatible charger, EU wall supply, charging and USB data cables, computer adapters.
- All fasteners, clips, consumables and tools. The concept uses 4 M3 × 12 mm female–female posts, 8 M3 × 8 mm socket screws, 8 M3 washers, a 2.5 mm hex key and 2 matching horn screws with their driver. Verify actual sizes and include every extra fixing.

Give numbered assembly and wiring steps for the exact kit. For each joint list parts, screw count, thread, length, washer order and tool or clip type. Map A and B for each cable to real sockets, pins, polarity and voltage using the kit manual. Treat the 3D sockets as illustrative. Include charging, firmware upload, wheels-raised testing and shutdown. Never guess missing details.

Verify fit, voltage, peak current, programming access and autonomous operation. Show direct links, exact variants, quantities, box contents, stock, arrival dates and delivered total. Flag every unknown. If over budget, show the cheapest verified complete option and the gap. If you lack live access, give search terms. Stop for my approval before ordering.
```

<!--/PROMPT-->

## Experiment before powering the wheels

Run the controller on synthetic frames using a C++ compiler. Then compile the firmware using [PlatformIO Core](https://docs.platformio.org/en/latest/core/installation/index.html).

```sh
c++ -std=c++11 -Iinclude tests/controller.cpp -o /tmp/rook-test
/tmp/rook-test
pio run
```

[Start with the servos disconnected](BUILD.md). Capture a red target, move it across the frame and remove it. Compare the default colour threshold with the optional two-sample colour classifier. Only attempt a supervised floor run once the wheels hold still in neutral.

## Rebuild the website

GitHub Pages serves `docs/`. Edit `docs/prompt.txt` once. Run `npm ci && npm run build` to regenerate the README and HTML prompt blocks, plate drawings, viewer and scale-labelled render. The [Three.js license](docs/THREE-LICENSE.txt) covers the bundled renderer.

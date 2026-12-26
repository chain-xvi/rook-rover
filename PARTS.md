# Rook Mini · Complete order checklist

[Start the 29-step 3D assembly](https://chain-xvi.github.io/rook-rover/#step-1) · [Step list](ASSEMBLY.md) · [First screw](https://chain-xvi.github.io/rook-rover/#step-2) · [Servo wiring](https://chain-xvi.github.io/rook-rover/#step-14)

[3D model](https://chain-xvi.github.io/rook-rover/#model) · [Copy the order and assembly prompt](https://chain-xvi.github.io/rook-rover/#prompt) · [Joints](MECHANICS.md) · [Connections](BUILD.md)

**Sourcing target, unverified.** Amazon.nl, Netherlands, delivery by 29 December 2026. €50 maximum including VAT and shipping. No hardware, tools or consumables assumed. Prefer one programmable kit that can track a colour without needing a phone or external computer during motion. A computer may be needed for programming. Require a supported workflow and the right USB adapter.

Use the codes in the viewer. For each row, record the exact variant, supplier evidence, included quantity and shortfall. If a kit uses a different mechanism, document the replacement for each affected row. Never order duplicate fasteners that are already included.

| View | Items that must be supplied | Verify before ordering |
|---|---|---|
| M1 · full rover | 1 finished 80 × 92 mm platform with rear skid, 1 removable 80 × 52 mm camera tray | 3 mm plates, matching holes, access from below, wheel and plug clearance |
| M2 · screws and posts | 4 female–female M3 posts 12 mm long, 8 M3 × 8 socket cap screws, 8 flat washers | [Thread engagement and tool](MECHANICS.md). No nuts needed for this arrangement |
| D1 · drivetrain | 2 continuous micro servos with leads, 2 snap mounts, 2 × 50 mm wheels with tyres, 2 matching horn hubs, 2 centre screws | Wheel and spline match, horn-to-wheel retention, torque, polarity and signal level. Include any separate mount clips or screws. Positional servos cannot drive these wheels |
| E1 · camera deck | 1 programmable board with fitted connectors, 1 camera with ribbon, 1 bracket and board retainers | Reference Freenove FNK0085 ESP32-S3 with PSRAM and OV2640. Confirm sensor, pin map, connector access and software support |
| P1 · power and wiring | 1 protected battery pack, matching cradle and clips, 1 switched power module with charging interface, regulation and distribution, complete keyed leads for battery, board, both drives and removable arm connection | Verify pack size, charge compatibility, loaded supply ratings, connector orientation and common ground. Include all adapters. The drawn wires are schematic |
| K1 · off the robot | Compatible charger, EU mains supply, charge lead, USB data lead, computer adapters, 2.5 mm hex key, matching wheel screw driver, any extra tools, clips, ties and consumables | Charge and program from an empty workbench. Include storage or programmer if the kit requires them |

The dimensions are targets. For geared DC motors require a suitable dual motor driver, matching shafts and hubs, and revised control code. Reject any option that needs soldering, drilling, cutting, printed adapters or improvised wiring.

## Walkthrough inventory

| Steps | Check against the box |
|---|---|
| 1–5 | M1 chassis and M2 lower hardware B1–B4 with four posts, four washers and hex key |
| 6–11 | D1 drive pair, snap saddles, wheel assemblies, horn screws WL and WR and matching driver |
| 12–15 | P1 pack, cradle, switched module with its clips and both factory servo leads |
| 16–20 | M1 tray, M2 upper screws T1–T4 and remaining four washers |
| 21–24 | E1 controller and clips, camera, bracket, ribbon and K1 USB data cable with required adapter |
| 25–29 | P1 controller harness with board adapter, arm jumper, pack lead, K1 matched charger, cable and EU supply. Include a wheel support for bench testing if needed |

Screw IDs refer to the walkthrough. Programming and charging cables appear only during use. The arm jumper is shown removed to keep the rover disarmed.

## Why the earlier selection is incomplete

Amazon NL snapshot from 26 December 2026, VAT and delivery included. These are comparison prices. **Do not order this set as a complete robot.**

| Earlier item | Price |
|---|---:|
| [Freenove camera kit](https://www.amazon.nl/dp/B0BMQ8F7FN) | €20.95 |
| [Three continuous servos](https://www.amazon.nl/dp/B0GR9V4JKY) | €8.88 |
| [Breadboards and jumpers](https://www.amazon.nl/dp/B0GZNSKZDJ) | €11.25 |
| [USB terminal adapters](https://www.amazon.nl/dp/B0HJYS7KSG) | €7.39 |
| **Incomplete subtotal** | **€48.47** |

Only €1.53 remains under the cap. This set lacks the finished chassis, wheels, mounts, onboard power system and tools. The breadboard and loose-wire adapter also fail the plug-in requirement. Reprice the whole kit from scratch. Report any shortfall before checkout.

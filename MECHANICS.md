# Rook Mini · Mechanical assembly

[Start the 29-step 3D assembly](https://chain-xvi.github.io/rook-rover/#step-1) · [Step list](ASSEMBLY.md) · [First screw](https://chain-xvi.github.io/rook-rover/#step-2) · [Servo wiring](https://chain-xvi.github.io/rook-rover/#step-14)

[Exploded viewer](https://chain-xvi.github.io/rook-rover/#model) · [Parts by module](PARTS.md) · [Wiring](BUILD.md) · [Order and assembly prompt](docs/prompt.txt)

This is the target geometry for a bought kit. Confirm all fittings against its manual. The metric bar measures projected dimensions. Exploded offsets only separate parts for inspection.

## 1. Check the platform

Place the nose away from you. The base is 80 mm wide and 92 mm long. Its rear skid sits between the wheels and behind the axle. The 80 × 52 mm upper plate sits 2 mm back from the nose. Both plates are 3 mm thick. Hole positions measured from each plate’s rear left corner are in millimetres.

| Plate | Left and right | Rear and front |
|---|---|---|
| Base | 6, 74 | 44, 84 |
| Tray | 6, 74 | 6, 46 |

Look for four Ø3.6 mm clearance holes on a 68 × 40 mm pattern. Compare the [tray drawing](docs/carrier.svg) with the supplier dimensions. The optional [A4 fit check](docs/fit-check.svg) has a 50 mm reference line at 100% print size. Select matching factory plates if the holes differ.

## 2. Attach the lower posts and drive

1. At each base hole, insert one M3 × 8 socket screw through a washer and the base from underneath. Start one 12 mm M3 female–female post by hand from above. Repeat four times. Use a 2.5 mm hex key. Check that the heads clear the servo mounts.
2. Snap each servo into its matched saddle with the shaft pointing out. Lock both saddles into the supplier's base fittings. Target axle position is 62 mm from the rear. Check both axes align. Require all clips or the kit's specified mount screws.
3. Fit each preassembled 50 mm wheel and horn to the corresponding spline, tyre facing out. Secure each horn with its supplied centre screw and matching driver. The servo determines this thread and length. Confirm them with the seller. M3 tray screws belong only in the posts.
4. Check that each tyre clears the deck, harness and mounts. The integral skid must touch the ground with both tyres. Use a kit-supplied caster and its fixing kit if substituted.

## 3. Fit power and upper deck

1. Leave power disconnected. Clip the protected pack into the base cradle. Secure the switch module at the rear with the charging port accessible. The nominal 12 mm gap has to accommodate the pack, cradle, connector bends and insulation. Check actual dimensions before ordering.
2. Route the unpowered servo leads around the side edges and into their confirmed keyed sockets. Keep them clear of the wheels and plate holes.
3. Lower the tray. Insert the remaining four screws through washers and the tray into the post tops. Start all four loosely, then tighten diagonally without crushing the plate. Use the kit torque limits.
4. Clip the board and camera into the tray. Check the ribbon and locking tab. Follow the [connection map](BUILD.md) and [programming sequence](ASSEMBLY.md) before connecting battery power.
5. To change the camera module, disconnect all power, label and unplug the harness, remove only the four top screws and lift the tray. The lower posts, drive and battery carrier remain installed.

## Screw stack at each corner

<img src="docs/stack.svg" alt="Schematic of a threaded spacer between two clamped plates" width="145">

Schematic, dimensions in mm. Each end uses a socket head → flat washer (3.2 bore × 7 outside × 0.5 thick) → 3 plate → M3 post. Each fully threaded M3 × 0.5 screw is 8 long under the head. Engagement is 8 − 0.5 − 3 = 4.5 per end. A 12 mm through-threaded post leaves 3 mm between screw tips. Check usable threads and clearance on both ends. No separate nuts are needed. Redo this calculation for any substituted kit.

Reference dimensions from Accu for [socket screws](https://www.accu.co.uk/metric-cap-head-screws/3818-SSCF-M3-8-A2), [washers](https://www.accu.co.uk/metric-flat-washers/465682-HPW-3-2-7-0-5-N) and [clearance holes](https://www.accu.co.uk/p/449-tapping-drill-size-chart-clearance-holes). These references do not establish kit contents.

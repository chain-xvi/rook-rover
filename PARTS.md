# Rook · Sourcing checklist

[Interactive design](https://chain-xvi.github.io/rook-rover/) · [Assembly](BUILD.md)

These are target allocations for a Netherlands order. The links describe the desired hardware or offer a starting point for comparison. Seller prices can exceed the targets.

| Qty | Target | What to verify |
|---:|---:|---|
| 1 | €15 | [Freenove ESP32-S3 WROOM camera board](https://store.freenove.com/products/fnk0085) or [matching board](https://www.aliexpress.com/wholesale?SearchText=Freenove+ESP32+S3+WROOM+OV2640+8MB+PSRAM). Include OV2640 and ribbon, 8 MB octal PSRAM, ≥8 MB flash, soldered headers and USB serial. Verify [pinout](https://github.com/Freenove/Freenove_ESP32_S3_WROOM_Board/blob/main/ESP32S3_Pinout.png) and the [camera mapping](https://github.com/Freenove/Freenove_ESP32_S3_WROOM_Board/blob/main/C/Sketches/Sketch_07.1_CameraWebServer/camera_pins.h) for ESP32S3_EYE. |
| 1 | €8 | [2WD chassis](https://www.cytron.io/p-2wd-smart-robot-car-chassis) with two prewired 3–6 V TT gearmotors, two wheels, caster, fasteners and motor brackets. Check space for both power sources. |
| 1 | €3 | [DRV8833](https://www.ti.com/product/DRV8833) dual H-bridge breakout. Exposed active-high enable (nSLEEP), default low, four inputs, installed headers and motor/power terminals or matching plugs. Match each motor's stall current at pack voltage to the breakout's rated limits. |
| 1 | €4 | [VL53L0X](https://www.pololu.com/product/2490) breakout rated for 3.3 V VIN and I²C logic, fitted header and pull-ups. |
| 1 | €4 | Switched 3×AA holder with leads, three matching fresh alkaline AA cells. Motor supply only. |
| 1 | €7 | [Compact 5 V USB power bank](https://www.action.com/nl-nl/p/3204292/re-load-powerbank/) with at least 1 A output. Check that the output stays on under board load. |
| 1 set | €5 | USB data cable for the computer, compatible bank cable, 2.54 mm female jumpers, matching power and motor leads, mounting tape, ties, small screwdriver and a camera mount made from packaging. |
| | €4 | Delivery allowance. Include VAT in each item. |
| | **€50** | Target ceiling including delivery. |

Compare [Amazon NL](https://www.amazon.nl/s?k=freenove+esp32+s3+camera) and [AliExpress](https://www.aliexpress.com/wholesale?SearchText=esp32+s3+camera+ov2640). Check the selected variant rather than the search thumbnail. A bare camera, classic AI-Thinker ESP32-CAM or an S3 with a different pin map is not a drop-in substitute. Check connectors before ordering. If the headers or motor leads are loose in the box, assembly may require soldering.

If the price is high, reuse a compatible power bank or borrow tools first. Keep the range sensor and motor switch in the design.

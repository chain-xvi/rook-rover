# Rook · Bring-up

[Parts and source links](PARTS.md) · [3D view and steering demo](https://chain-xvi.github.io/rook-rover/)

## 1. Start with the wheels raised

Disconnect both supplies before wiring. Leave the AA holder switched off and the arm jumper open. Attach the TT motors to opposite sides of the chassis. Mount the caster at the rear. Secure the camera at the front facing slightly down, with the VL53L0X below it looking straight ahead. Nothing should block its two apertures. Fasten the battery holder, USB bank and cables clear of the wheels. Keep the motor switch accessible. The render shows approximate placement only.

## 2. Wire by GPIO label

This mapping assumes the [Freenove ESP32-S3 WROOM board](https://github.com/Freenove/Freenove_ESP32_S3_WROOM_Board) and a [DRV8833 module with a sleep pin](https://learn.adafruit.com/adafruit-drv8833-dc-stepper-motor-driver-breakout-board/pinouts). Verify the board revision and motor current ratings before connecting power.

| Source | Destination |
|---|---|
| Camera ribbon | Dedicated camera socket, following the board guide |
| ESP32 3V3 and GND | 3.3 V compatible VL53L0X VIN and GND |
| GPIO 1 and 2 | Sensor SDA and SCL respectively |
| GPIO 38 and 39 | DRV8833 AIN1 and AIN2 |
| GPIO 40 and 41 | DRV8833 BIN1 and BIN2 |
| GPIO 47 | Driver nSLEEP / SLP, low disables outputs |
| ESP32 GND | Driver GND, shared with AA negative |
| Switched AA positive | Driver VM only |
| AOUT1 and AOUT2 | Left motor leads |
| BOUT1 and BOUT2 | Right motor leads |
| GPIO 42 | Removable jumper to GND for arming, initially open |

Power the controller over USB from the computer during setup or the 5 V power bank during floor runs. The AA pack powers the driver separately. Join grounds only. Keep motor voltage away from logic pins. Never power a motor from the ESP32. Use a breakout with nSLEEP held low by default and no hard connection to VM. The physical switch cuts motor power even if the program hangs.

## 3. Flash with motor power off

Use the board's USB serial connection and a data cable. From this repo with PlatformIO Core installed, run each command in order.

```sh
pio run
pio run -t upload
pio device monitor -b 115200
```

Wait for the prompt to leave the arm jumper open. If the sensor check fails, expect no motion. Check the ribbon with power removed, board type, PSRAM, I²C pins and sensor supply. Firmware uses standard Wire on port 0. Camera control uses port 1 in the pinned framework.

Move a single red object left to right. Expect x to increase from near 0 toward 159. If reversed, correct camera orientation before driving. Check that red pixels rise above 80 and fall below 80 when removed. Place a flat board 50 cm ahead. Expect valid=1 and approximately 500 mm. A featureless open room can produce no valid return. Use a backdrop within 1.2 m.

## 4. Validate before releasing the rover

1. Keep wheels off the floor. Confirm armed=0. With the AA switch on and the jumper open, both wheels must stay still. If either moves, switch off immediately.
2. Show the camera a red object and a valid range of 31–120 cm. Fit the GPIO 42 jumper to GND after boot. A centered target should give short forward bursts on both wheels. Remove the jumper to disarm. If a motor runs backwards, disconnect both sources before swapping that motor's leads.
3. For a left target, the right wheel alone should turn. Check the opposite direction. Hide the target, then block the sensor within 30 cm. Confirm both commands go to zero in each case.
4. Switch off and disarm. Move to a clear level floor away from stairs, pets and people. Repeat at low speed with the motor switch in reach. With the jumper fitted the rover can restart when the target or valid range returns.

## Limits to measure

The firmware rejects stale samples over 300 ms, invalid readings, ranges outside 301–1200 mm and red coverage outside 80–4800 pixels. It pulses for up to about 60 ms before sampling again. Sleeping the driver lets the wheels coast. **30 cm is the cutoff for new commands, not a guaranteed stopping distance.** Record the real stopping gap across ten runs before increasing speed. Watch for stalls at low duty and shut off promptly. This is supervised indoor experimentation with one forward beam, no cliff detection and no mapping.

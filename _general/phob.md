---
layout: default
title: Phob Calibration
permalink: /setup/phob/
parent: Setup
nav_order: 3
---
# Phob Calibration for SMS
*( guide by **Zeldocto** )*  

A PhobGCC (Phob) is a GameCube controller motherboard with hall-effect sticks and settings you change with button combos. This page covers the settings that matter for Super Mario Sunshine.  

[Official Phob Calibration Guide](https://github.com/PhobGCC/PhobGCC-doc/blob/main/For_Users/Phob_Calibration_Guide_Latest.md){: .btn }  
Full list of every setting, updated with each firmware release. *If it disagrees with this page, trust the official guide.*  

**What to set up for SMS**
1. Calibrate the notches on both sticks.
2. Set your R trigger to read **~220** when it is fully pressed.
3. Decide if you want a hair trigger (optional).

## Before You Start

**You will need** a program that shows your controller's exact values, on a homebrewed Wii or in regular Dolphin (not Slippi):
- [SmashScope](https://compendium.dol-003.info/smashscope), also on our [tools](/tools) page.
- [GCC Test Suite (GTS)](https://github.com/greenwave-1/GTS/releases/latest), which the PhobGCC team now recommends. Either one works.

**1. Wake up the sticks.** Plug in the controller and tap **B**. Phob sticks stay centered until you do this.  

**2. Turn off Safe Mode.** Hold **A + X + Y + Start** for about 1 second, until the sticks jump to the top right, then let go. No other command works while Safe Mode is on.  

**3. Check your firmware version.** Press **A + Z + D-pad Up**. The C-stick's Y value is your version, so `31` means v0.31.  

‼️ **Button combos change between versions.** This page is written for **v0.31**. ‼️  
- **Newer than v0.31:** check the combos against the [official guide](https://github.com/PhobGCC/PhobGCC-doc/blob/main/For_Users/Phob_Calibration_Guide_Latest.md).
- **Older than v0.31:** use the [guide for your version](https://github.com/PhobGCC/PhobGCC-doc/blob/main/LEGACY.md), or [update your firmware](https://github.com/PhobGCC/PhobGCC-doc/blob/main/For_Users/Phob_Programming_Guide.md).
- **Older than v0.27:** you have to update to follow the trigger section, as Mode 7 doesn't exist yet.
- **Nothing happens:** you are probably on v0.23 or older, and should update.

## Stick and Notch Calibration
Calibrate both the analog stick and the camera stick (C-stick). If you play a lot, redo this **every few months**.  

{% include yt.html id="hscmtzy7dqs" %}  
*( official PhobGCC notch calibration video )*  

Press **A + X + Y + L** to calibrate the analog stick, or **A + X + Y + R** for the C-stick. The stick you are *not* calibrating will move by itself to show you what to do.  

**Part 1: Measuring**
1. When the guide stick is centered, let go of the stick you are calibrating and press **A**.
2. When the guide stick points in a direction, hold your stick in that notch and press **A**. Enter the notch the same way you would in game.
3. If your controller has no notch there, let go of the stick and press **A**. Standard controllers only have the 8 main directions.
4. Repeat until all 32 steps are done. Press **Z** to go back if you make a mistake.

*If your controller has extra notches and has never been calibrated, do one pass with only the 8 main directions first, then calibrate again with all of them.*  

*Ignore what your own stick shows on screen during this part. It is still using the old calibration.*  

**Part 2: Adjusting notches**
1. The guide stick points at the notch you are adjusting. Hold your stick in that notch to see its value.
2. Press **X** (clockwise) or **Y** (counterclockwise) to move it, or **B** to reset it.
3. Press **A** for the next notch. When the guide stick returns to center, your calibration is saved.

You have to finish **both parts** or nothing is saved. To only adjust notches later, start the calibration and press **Start** to skip Part 1.  

**What to aim for in SMS**
- **Diagonals:** get X and Y as close to equal as you can, around (70, 70). The game removes a 15 unit deadzone from each axis before working out your angle, so uneven diagonals end up slightly more uneven in game.
- **Cardinals:** these are forgiving. If the other axis is within 15 of center, the game reads a perfectly straight input.

## Trigger Calibration
FLUDD's power comes from how far R is pressed. Set R so that it reads **~220 when it is fully held down** and the digital button has clicked.  

This gives you the fastest [rocket storage](/techniques/rocketstorage/) possible on an OEM controller, and more consistent rockets on [Mecha Bowser](/shines/pinna/episode1/). If your trigger falls short, the rocket charges slower.  

**1. Read your trigger.** With R in Mode 1 (the default), fully hold it and note the value. If it is already around 220 or higher, leave it alone and skip the next two steps.  

**2. Switch R to Mode 7.** Tap **A + B + R** to move to the next trigger mode, until the C-stick's X value shows `7`. Mode 7 multiplies your analog value and doesn't change the digital click.  

**3. Raise the scaling.** Hold **B + R** (clicked all the way in) and press **D-pad Up** to raise it, or **D-pad Down** to lower it. While you do this, the R value on screen is the scaling, not your trigger. Let go of everything, fully hold R again, and repeat until it reads ~220.  

These are good starting points:  

| R reads (Mode 1) | Set scaling to |
|:---:|:---:|
| 200 | 58 |
| 190 | 63 |
| 180 | 69 |
| 170 | 75 |
| 160 | 83 |
| 150 | 91 |
| 140 | 100 |

Press **L + R + Z** to see your settings. The R trigger value on screen is your scaling, and the C-stick's X value is your mode.  

*You don't need exactly 220. The game stops counting at 180 above the trigger's resting value, so a few units either way makes no difference.*  

⚠️ **Only use Mode 1 or Mode 7.** SMS needs both the analog slide and the digital click, and modes 2, 3, 5, 6, and 8 each take one of them away. ⚠️  

*Holding B can back you out of the test screen. Your setting still saves, so just go back in.*  

### Hair Trigger (Optional)
Raising the Mode 7 scaling past what you need for 220 makes R reach full power earlier in the press. This is personal preference:
- **Pros:** can make [spam sprays](/techniques/spamsprays/) more consistent.
- **Cons:** can throw off your timing, and a light touch on R can make you hover by accident.

Raise it a little at a time, and practice with it before using it in runs.  

## Finishing Up
- **Turn Safe Mode back on** with **A + X + Y + Start**, so you can't change settings mid-run.
- **Skip pressing B every time you plug in** with **A + X + Y + Z**. The sticks point up-right for on and down-left for off. Only do this once your calibration is good. Do it before turning Safe Mode on, and again after every recalibration.
- **Leave the other stick settings at default** unless you have a problem to fix. Waveshaping in particular imitates PODE, which can cause [dropped spins](/game/misc/controllerinfo/).
- **Snapback under 15 doesn't matter**, since it is inside the game's deadzone. If yours is higher, see the snapback section of the official guide.

## Command List
*For v0.31. All of these except the first need Safe Mode off.*  

| Command | Buttons |
|:---|:---|
| Safe Mode on/off | A + X + Y + Start |
| Show firmware version | A + Z + D-pad Up |
| Calibrate analog stick | A + X + Y + L |
| Calibrate C-stick | A + X + Y + R |
| Next R trigger mode | A + B + R |
| R trigger scaling up/down | B + R + D-pad Up/Down |
| Show trigger settings | L + R + Z |
| Skip pressing B on plug-in | A + X + Y + Z |
| Reset everything except stick calibration | A + B + Z + Start |

*For the L trigger, use L in place of R in the trigger commands. L's mode shows on the analog stick instead of the C-stick.*  

[Basten's custom PHOB software](https://github.com/GewoonBasten/phobgcc-oem-origin-reset){: .btn }  
- Allows the usage of OEM X+Y+Start input reset feature

---
layout: default
title: Autosplit
permalink: /tools/autosplit/
parent: Tools
nav_order: 1
---

# Autosplit
{: .no_toc }

*by Basten*

An autosplitter watches your game feed and splits LiveSplit for you, through Integration or Hotkeys. It now also works on the Shine-Get frame.

## What you need
- AutoSplit software (recommended: Pilgrim Autosplitter customized by Basten)
- Masks (easy to create with the software mentioned above)

## AutoSplit Software

[Pilgrim Autosplitter](https://github.com/GewoonBasten/pilgrim-autosplitter-v1.1.4){: .btn }  
Fork by Basten that adds Burst Mode, Mask Tool and Threshold Helper. *(Windows, Mac and Linux)*

[Toufool AutoSplit](https://github.com/Toufool/AutoSplit){: .btn }  
The older standard visual autosplitter. *(Windows)*

<p align="center"><img src="/assets/autosplit/pilgrim-autosplitter.png" alt="Pilgrim Autosplitter v1.1.4"></p>

## Setup with Pilgrim Autosplitter
1. Download and install [here](https://github.com/GewoonBasten/pilgrim-autosplitter-v1.1.4/releases/latest).
2. Download the masks for your version:  
[JP Masks](/assets/autosplit/SMS-Masks-JP.zip){: .btn download="" } [PAL Masks](/assets/autosplit/SMS-Masks-PAL.zip){: .btn download="" }
3. Once AutoSplit is open, select your capture source.  
*On Windows, use OBS Virtual Camera, since Windows usually doesn't allow the same capture device in separate software.*
4. Remove any black areas around your capture.
5. Click the settings wheel and select Burst Mode with 2–4 seconds (enabling Create New Folder is suggested).
6. Create your Start, Shine-Get Split and End-split frames by selecting "Take Burst" right before your split frame appears on screen.
7. Select Mask Tool in the Autosplitter settings.
8. Select the mask you downloaded, then select your target frame in the Burst folder.  
*If the preview of your mask looks off, try changing your crop settings.*
9. After exporting, the Threshold Helper opens automatically and suggests a threshold based on your burst images. It also shows the closest neighbor, so you know which value to stay above.
10. Select Export and the threshold is added to your file name automatically. You can change it in the interface at any time; it updates the file name when you deselect it.

## Tips
- Make sure no black areas are visible around your capture. Take a screenshot to confirm rather than looking at the GUI.
- Once set up, save your profile.
- Use "Loop" to repeat the same split for a set amount of time.
- Use "Dummy" to trigger a fake split (for example, if you don't use the Airstrip split). No hotkeys or messages are sent to LiveSplit.

## Credits
Split images and setup by Basten. Ask questions in the [SMS Discord](https://discord.gg/super-mario-sunshine-speedruns-83214196182880256).

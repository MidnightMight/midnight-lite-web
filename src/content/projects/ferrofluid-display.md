---
title: Ferrofluid display add-on
summary: A round add-on board that makes a bottle of ferrofluid dance, sitting under a ReSpeaker voice board and an ESP32.
status: in-progress
topics:
  - electric
tags:
  - KiCad
  - ESP32
  - 3D printing
cover: /img/photos/ferrofluid-v2-assembled-leds.webp
order: 1
featured: true
started: Sep 2026
skills: PCB design, USB-C power delivery, power electronics, 3D printing, acoustics
tools: KiCad 10, XIAO ESP32S3, ESPHome, Bambu Lab X1C
cost: ''
video: ''
link: ''
files: []
draft: false
---

## Why I built it

Whenever I watched _Venom_ and similar movies, I found myself imagining a display that could actually _show_ sound as it came out. That’s when the idea hit me: a ferrofluid display would be a really cool thing to build.

Back in uni, I was part of a club that tinkered with all sorts of projects, and one of them was a ferrofluid speaker. It was a neat concept, but it got me thinking: what if I combined it with something I actually needed?

I’d recently set up a local AI assistant through Home Assistant to run things around the house. The one piece missing was a dedicated device for it, something like what the Google Nest Mini is for Google Home. So the plan came together: a ferrofluid smart speaker designed to work with Home Assistant.

Before starting, I searched online to see if anyone had already made one. I only found a single ferrofluid speaker, and it was Bluetooth-only, with no Wi-Fi and no smart home integration. That settled it. If I wanted one, I’d have to build it myself.

## How it works

A Ø100 mm round board sits under a Seeed ReSpeaker XVF3800 and a XIAO ESP32S3 on nylon standoffs. It:

- takes **USB-C power** and asks the charger for 9 V (a CH224A chip handles the USB-PD talk),
- turns that into a clean **5 V rail** with a TPS565208 buck converter,
- drives an **electromagnet** under the bottle with a PWM-switched MOSFET, which makes the ferrofluid move,
- reads **two temperature sensors** so the coil can't cook itself,
- has a socket for an **addressable LED strip** to backlight the bottle (left out of the first version for now).

## The build

It's a stack, from the bottom up: three legs filled with steel for weight, the ReSpeaker and my board hanging on rubber grommets with the mics facing down, a sealed 0.7 L speaker box, a cone deck that spreads the sound sideways, and a cap that holds the bottle and the electromagnet. Every part is 3D printed in PETG.

<div class="embed3d" data-src="/embed/ferrofluid-v2-3d.html" data-title="3D model of the ferrofluid speaker v2"><img src="/img/uploads/ferrofluid-v2-3d-poster.webp" alt="3D model of the v2 ferrofluid speaker: speaker box, cone deck, cap, bottle and electromagnet" loading="lazy"><button type="button">Open the 3D view</button></div>

The 3D model is the 18 November design. Spread the parts out or cut it in half to see inside.

The mics sit as far from the speaker as they can, so the assistant can still hear me over the music. A simulated click shows the idea: the sound goes out sideways, and the box shields the mics underneath.

![Animation: a click from the speaker spreads out sideways from under the cone deck, and only weaker waves reach the mics under the speaker box](/img/uploads/ferrofluid-v2-pulse-sim.gif)

Every connection, part choice and calculation is written up with datasheet page references in the project's design notes, and each step has its own build log below.

## Where it's at

- **Board:** five v1.1 boards made and assembled by JLCPCB. The 9 V and 5 V rails work perfectly.
- **Case:** the v2 stack is printed and stacked. The boards are still outside it on test leads.
- **Ferrofluid:** follows the bass of the music, or the voice while the assistant talks.
- **Wake word:** my own "Hey Gemma", trained on my voice and on the speaker's own music.

<div class="vid"><video controls aria-label="Close-up of the ferrofluid in the bottle, blobs jumping and splitting to the music (no sound)" muted loop playsinline preload="metadata" poster="/img/photos/ferrofluid-v2-closeup-poster.webp"><source src="/img/photos/ferrofluid-v2-closeup.webm" type="video/webm"><source src="/img/photos/ferrofluid-v2-closeup.mp4" type="video/mp4"></video></div>

Next: mount the boards inside, measure the new box and retune the EQ, then cover it in fabric.

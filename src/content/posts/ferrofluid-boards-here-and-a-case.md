---
title: The ferrofluid boards are here, and the speaker gets a case
description: The assembled boards arrived, I flipped the speaker the other way up, rebuilt the case around the real bottle, and changed it four times in a week. It also takes casts from YouTube Music now.
date: 2026-11-07
topic: electric
project: ferrofluid-display
cover: /img/uploads/ferrofluid-v1-1-board-assembled.webp
draft: false
---

The boards from JLCPCB are here, and the project has stopped being renders. The through-hole connectors and the two big capacitors are soldered on, and the case has already been through four versions.

![The assembled ferrofluid add-on board, version 1.1, with its connectors and capacitors soldered on](/img/uploads/ferrofluid-v1-1-board-assembled.webp)

![My green add-on board next to the black ReSpeaker board it sits under](/img/photos/ferrofluid-v1-1-board-and-respeaker.webp)

My last post promised bring-up results, and they're good. The USB-C charger hands over 9 V, the buck converter turns it into a steady 5 V, and both rails work perfectly. The board powers the ReSpeaker and the firmware runs.

## The speaker changed direction

I'd designed the case with the speaker firing downward. Then I checked how the Google Home Mini does it, and its speaker faces up. So I reversed that decision.

The awkward part was that the grille and the deck were already printed. Rather than throw them away, I kept both exactly as they are and designed the new parts around them. The speaker now fires up through the grille, under a deck on four pillars, with a 12 mm gap all the way round to let the sound out.

## Rebuilding the case so it's easy to change

The earlier parts were in OpenSCAD. For the new ones I moved to SolidCraft, a young parametric CAD program, and rebuilt the parts that weren't printed yet from scratch.

The reason is simple: I don't know yet which dimensions will be wrong. Every important size now has a name, like `tilt`, `sound_gap`, `neck_d` or `flat_w`. If the bottle's clip is too tight, I change one number and export again. As a test, I changed the tilt and the sound gap, and all 74 features rebuilt without errors.

It wasn't all smooth. It couldn't round the edges of the bottle's spine, so those stay crisp for now, and the exported meshes had hairline cracks that needed stitching before they could be printed.

## Designing around the real bottle

My first attempt assumed a block-shaped bottle with a wide neck. Then I actually measured it. It's a round moon flask:

- 85 mm wide and about 25 mm thick
- about 97 mm tall
- a flat bottom only 40 mm wide
- a 16 mm cap

Before any case existed, I tried the bottle on a printed plate with the electromagnet behind it, to see the ball jump to the magnet:

![The moon flask bottle on a green printed plate, with the round electromagnet behind it and the ferrofluid ball resting at the bottom](/img/photos/ferrofluid-bottle-magnet-test.webp)

So the top of the case now has a curved saddle for that small flat, and a snap clip that grabs the cap. The ball inside floats and goes to the magnet by itself, so the 50 mm electromagnet sits at 45° behind the bottle, a little above the centre of the circle.

![Render of the case from the front, showing the bottle in its saddle](/img/uploads/ferrofluid-case-render-front.webp)

![Render of the case from the back](/img/uploads/ferrofluid-case-render-back.webp)

These two are renders, not photos.

## Making it look comfy

Google and Apple cover their speakers in fabric mesh, and I want that same soft look, a bit like a couch. The body is a 130 mm drum with big rounded edges. One tube of stretchy speaker cloth goes from under the base, over the shoulder and into a groove on top. That hides the pillars, the screws and the sound gap, and the sound passes straight through it. The mics and LED windows stay uncovered, and the buttons press through the cloth.

## How it all connects

Seven wires link my board to the XIAO's pads on the ReSpeaker. The coil and the two temperature sensors plug into my board, and the board has a socket for an LED strip that I've left out of this first version. The speaker plugs into the ReSpeaker. Power only goes in through my board's USB-C.

![Wiring diagram: the add-on board in the middle, connected to the charger, electromagnet, temperature sensors and LED strip on one side, and by seven wires to the XIAO pads on the ReSpeaker on the other](/img/uploads/ferrofluid-wiring.svg)

## New in the firmware

The firmware picked up a few things along the way:

- **Backlight effects:** Twinkle, Rainbow, Pulse, Candle, Fireworks and a Beat mode that follows the bass. They're written for the LED strip, which isn't in this first version, so they're waiting for a later one.
- **Conversation mode:** after an answer it listens again, so I don't have to repeat the wake word. It's a switch in Home Assistant.
- **Mute** stays on the physical button, and the case has press tabs so it still works with everything closed up.

I also tried a spoken "let me check" filler for slow answers. It came out patchy and hard to hear, so it's switched off.

- **Volume ducking:** a slider in Home Assistant sets how far the music drops while it's listening to me.

## Casting from my phone

I wanted to send music from the YouTube Music app, like with a Google speaker. Real Google Cast isn't possible: it needs a certificate that Google only puts in devices it signs off, and an ESP32 will never have one.

YouTube's apps also speak an older protocol, though, and that one is open. A small service on my home server shows up in the app's Cast menu as "Ferrofluid Speaker". When I cast, it fetches the audio and hands it to Music Assistant, which plays it on the speaker. It takes about 9 seconds to start each track, and it loads the next few ahead so the gaps are short.

## Four versions of the case in a week

The first print of the cap paid off straight away. I marked up the problems on a photo:

![The first printed cap in blue, holding the bottle at an angle, with two spots circled in red where it needed changing](/img/photos/ferrofluid-cap-first-print.webp)

 The bottle needed to sit 5 mm further forward, the electromagnet a bit higher up the bottle, the wire passthrough had to grow to fit the connector, and the coil's cup needed vents. Those were quick number changes.

Then came the screws. The lid screws had grown to M3 × 70, and those are hard to find. So I split the sleeve into two rings that screw on separately. The lower ring holds the deck to the base, and the upper ring and cap screw into nuts in the lower ring. Taking off the upper ring now gets me to both boards.

That left two screw lengths. To make them all the same, I lifted the deck onto four 15 mm pillars that stand on the base's pillars. Now all eight are M3 × 45, the printed base doesn't change, and the gap the sound comes out of is taller. The whole thing is about 215 mm tall.

Last, the bottle. Its flat bottom turned out wider than the 40 mm I'd measured, so the curved saddle became a flat seat 60 mm wide. That's as wide as it can go before it covers the front mic holes.

Every part prints in PETG with no supports.

## Simulating the sound

At high volume the wake word stopped working, at about 74%. Too much music reaches the mics. Before printing more parts, I simulated the sound around the speaker. It covers the air only, with the case as hard walls, and I compared different decks and foam.

<div class="chart" data-title="Music reaching the mics, relative to the room, 1–2 kHz (more negative is better)" data-unit="dB">

| Change | Music at the mics, relative to the room (1–2 kHz) |
|---|---|
| Flat deck, no foam | −1.1 dB |
| 10 mm acoustic foam collar around the sleeve | −4.7 dB |
| 10 mm melamine foam collar | −5.8 dB |
| 20 mm melamine foam collar | −8.5 dB |

</div>

More negative is better. Tall cone-shaped decks made it worse. My first run was wrong, because the edge of the simulated space reflected sound back in, so I fixed that and ran it again.

Two cautions. The simulation doesn't include vibration travelling through the case, and that may be the bigger problem. And a plain 5 mm plastic ring did nearly as well as foam, so the shape may matter more than the foam does. So I'm building it with the flat deck first. If the wake word still struggles, I'll try a foam or card wrap before designing anything new.

## How it was made

As with the board, I worked with Claude (Anthropic's AI). It built the CAD model and wrote firmware and checks from my measurements. I made the calls, measured the real parts and did the soldering.

## What's next

Next on the printer is the lower ring, because it's small and quickly shows whether the nuts and screw holes line up. After that:

1. Print the upper ring, the cap with the flat seat, and the lifted deck.
2. Wire everything up and see if the coil follows the music.
3. Check the heat with the case closed, including whether the ReSpeaker's LED ring can stay on to back-light the bottle.
4. Try the wake word with music playing loud, with and without a foam wrap.
5. Stretch the fabric over it and see if it looks as comfy as I'm hoping.

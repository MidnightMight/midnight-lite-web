---
title: "Ferrofluid speaker v2: a proper speaker box, legs full of steel, and my own wake word"
description: I measured the little speaker driver, redesigned the whole stack around a sealed box with the mics underneath, fixed the prints that didn't fit, and trained a "Hey Gemma" wake word on my own voice.
date: 2026-12-15
topic: electric
project: ferrofluid-display
cover: /img/photos/ferrofluid-v2-assembled-leds.webp
video: ''
draft: false
---

The first case worked, but it had two problems I couldn't fix with small changes. The music sounded boxy, and once the volume went past about 74% the speaker couldn't hear its wake word anymore. So in the middle of November I stopped tweaking and redesigned the whole thing.

<div class="vid"><video controls aria-label="Close-up of the ferrofluid in the bottle, blobs jumping and splitting to the music (no sound)" muted loop playsinline preload="metadata" poster="/img/photos/ferrofluid-v2-closeup-poster.webp"><source src="/img/photos/ferrofluid-v2-closeup.webm" type="video/webm"><source src="/img/photos/ferrofluid-v2-closeup.mp4" type="video/mp4"></video></div>

A close-up of the bottle: the ferrofluid jumps, splits and pulls back together with the music. The clips in this post have no sound on purpose, so there's no copyrighted music in them.

![The printed v2 speaker: red cap with the bottle, green deck on pillars, blue speaker box and legs, with the ReSpeaker board lit up blue beside it](/img/photos/ferrofluid-v2-assembled-leds.webp)

## Measuring a speaker with no datasheet

The driver is a cheap 2-inch, 4 Ω, 5 W full-range speaker from a 4-pack, and it came with no datasheet. So I measured it, with a mic 1 cm from the cone and a sine sweep, once in free air and once in the old base.

What I found:

- It resonates at about **300–340 Hz**, which is high. It behaves more like a midrange driver than a woofer.
- It's lightly damped (Qts about 1.1–1.6). That rules out a bass port or a passive radiator. Both need a driver with Qts under about 0.6, and with this one they'd only add a boomy hump.
- The old base had a sharp peak at about **480 Hz, +9 dB**. That was the "honky" sound.

<div class="chart" data-title="Loudness by frequency, relative to 1 kHz" data-unit="dB">

| Frequency | Old base | Driver in free air |
|---|---|---|
| 100 Hz | −22 dB | −18 dB |
| 250 Hz | −9 dB | −1 dB |
| 480–500 Hz | **+9 dB** | +1 dB |
| 1–4 kHz | 0 to +4 dB | 0 to +7 dB |

</div>

Levels are relative to 1 kHz.

Real bass at 100 Hz isn't possible from this driver at any EQ setting, and I didn't want to buy a different one. The fix that does help is a **bigger sealed box with stuffing**. It should give about +3 dB between 150 and 300 Hz and halve that 480 Hz peak. Going beyond 0.7 L gained only about 1 dB more for 30 mm of extra height, so I stopped at **0.7 L**.

While waiting for the box, I set an EQ in Music Assistant: −8 dB at 480 Hz, +5 dB at 250 Hz, and a 100 Hz high-pass. Measured through the speaker, the 480 Hz peak dropped from +9 dB to +2.4 dB.

## Turning the stack upside down (again)

In version 1 the ReSpeaker's mics sat near the top, right next to the speaker. The new layout puts them as far away as possible: **at the bottom, facing down**, under the speaker box, with the speaker firing up and away from them.

From the bottom up:

1. **Three legs**, joined by a ring.
2. **The ReSpeaker and my add-on board**, hanging from the box floor on rubber grommets so the speaker's vibration doesn't go straight into the mics.
3. **The sealed speaker box**: floor, tube and baffle, 0.7 L of air with polyester fill inside.
4. **A cone deck** on four pillars. It spreads the sound out sideways through a 19.5 mm gap.
5. **The cap** with the ferrofluid bottle and the electromagnet, the same cap as before with a few small changes.

The cable runs up a channel at the back of the box, and the USB-C sits in the back gap between the legs.

Here's why that helps. This is a simulated click from the speaker, seen as a slice through the middle of the stack. The cone deck throws the sound out sideways, and the speaker box sits between the speaker and the mics as a shield, so only weaker sound that has bent around the box and bounced off the table reaches them.

![Animation: a click from the speaker spreads out sideways from under the cone deck, and only weaker waves reach the mics under the speaker box](/img/uploads/ferrofluid-v2-pulse-sim.gif)

It's a simple 2D model of sound in air, with hard walls and an absorbing edge so nothing bounces back in. It leaves out vibration through the plastic, so treat it as a picture of the idea, not a measurement.

![Render of the v2 stack from the front](/img/uploads/ferrofluid-v2-render-front.webp)

That's the render from 18 November, before the legs grew 25 mm. Here's the real thing, with the ReSpeaker wired up on the bench before it goes inside:

![The printed v2 stack with jumper wires running from it to the ReSpeaker board lying on the cutting mat](/img/photos/ferrofluid-v2-bench-wiring.webp)

### Take it apart yourself

This is the 3D model from the 18 November design, before the legs grew. Turn it, spread the parts out, or cut it in half to see inside. Tap or hover over a part to see what it is.

<div class="embed3d" data-src="/embed/ferrofluid-v2-3d.html" data-title="3D model of the ferrofluid speaker v2"><img src="/img/uploads/ferrofluid-v2-3d-poster.webp" alt="3D model of the v2 ferrofluid speaker: speaker box, cone deck, cap, bottle and electromagnet" loading="lazy"><button type="button">Open the 3D view</button></div>

It's about 2 MB, so it only loads when you open it.

## Why three legs, and why they're full of steel

A speaker 270 mm tall with a bottle on top is easy to knock over. So it needs weight down low, and the legs are where the weight goes. Each leg is hollow, and I fill it with steel BBs. There are about 170 g in total, and a lid on each leg lets me add or remove some.

I tried four legs first. They landed on the buttons and the cable channel. Three legs clear both, never wobble, and leave wide windows for the mics to hear through. The trade-off is that three legs tip a bit sooner. With the legs fairly full it should take a tilt of about 16–20° to knock it over. That's a lot for something sitting on a desk.

The legs and the ring are one print, held on by three long screws. Take those out and the whole frame drops off past the boards.

## What didn't fit

The first prints taught me a few things:

- **The nut pockets were too tight.** The M3 nuts wouldn't go in at all. I printed small test coupons, settled on 6.0 mm across the flats, and changed every pocket.
- **The grommets needed bigger holes.** They went into 6.3 mm only by force and fit snugly at 6.8 mm.
- **The floor wouldn't go into the tube.** There were three causes. It had only 0.2 mm of play, a key rib was in the way, and one boss overlapped another by 0.2 mm. The tube was reprinted with more room, a chamfer at the mouth and a new key tab, so the frame still only fits one way round.
- **The board connector needed more room** under the ReSpeaker. So the legs grew 25 mm, and the leg screws became M3 × 80.
- **The bottle came loose** when I tested it with a massage gun pressed against the case. That's my stand-in for a bump or a loud bass note. The cap now has a deeper ledge under the bottle (13 mm instead of 3 mm), open at the front, and the valve clip sits 3 mm further back.

The box is sealed with a bead of hot glue around the floor and the baffle seam. After that it only opens from the top, where four screws hold the deck and the baffle.

## The ferrofluid follows the voice too

Until now the coil only followed the bass. Now there's a setting called **Ferrofluid follows** with three choices:

- **Bass:** kicks and basslines.
- **Voice:** 200 Hz to 3 kHz, so singing and speech move it.
- **Auto:** bass for music and voice while the assistant is talking.

So the bottle reacts when the assistant answers, not only when music plays.

<div class="vid"><video controls aria-label="The v2 speaker on the bench, with the ferrofluid moving to music (no sound)" muted loop playsinline preload="metadata" poster="/img/photos/ferrofluid-v2-demo-poster.webp"><source src="/img/photos/ferrofluid-v2-demo.webm" type="video/webm"><source src="/img/photos/ferrofluid-v2-demo.mp4" type="video/mp4"></video></div>

The whole v2 stack on my bench, with the ferrofluid spiking to the music. The ReSpeaker is still sitting outside the case on test leads here.

![The ferrofluid in the bottle on top of the case, pulled into a blob by the electromagnet behind it](/img/photos/ferrofluid-v2-bottle.webp)

There's also a separate volume for the assistant's answers, and the music volume is capped at 90% so the speaker isn't pushed into distortion.

## Training my own wake word

The wake word was the other problem. The built-in ones either missed me with music playing or woke up on ordinary conversation. I tried several community wake words for a few days each, and dropped the ones that woke on normal speech.

Then I trained my own: **"Hey Gemma"**. I trained it on my gaming PC with an open-source microWakeWord trainer. I gave it recordings of my own voice, and recordings of the speaker's own music leaking into its mics, so it learned to ignore that.

To test it fairly, I added a temporary option in the firmware that streams exactly what the mic hears to my home server. I recorded minutes of quiet, reading aloud, background noise and music, and counted the wakes offline:

- **0 false wakes** on all the reading and noise recordings.
- About **17 of 25** tries caught in a quiet room.
- **13** caught over music in a held-out minute. Older models caught 1 to 4 in the same test.

That's not perfect, but it's a big step up from not waking at all over music. Once testing was done I took the mic stream back out of the firmware to save flash space.

## Things I've shelved for now

- **The LED backlight strip.** Its data pin turned out not to be free on this ReSpeaker, because using it upset the mute button line. Its effects are still in the firmware, switched off, until I give it a different pin.
- **The coil temperature sensor** has moved to that pin and isn't in use yet. The coil runs at 5 V and about 0.55 A, so it stays well inside what the board was designed for.

## How it was made

Like the earlier posts, I worked with Claude (Anthropic's AI) on this. It ran the sweep analysis and the box maths, built the CAD and the print files, and wrote the firmware changes and the wake word tests from my measurements. I made the decisions, measured the real parts, printed and assembled them, and recorded all the wake word samples.

## What's next

Everything is printed and stacked. The boards still live outside on test leads.

1. Mount the ReSpeaker and my board inside, under the box, on the grommets.
2. Measure the new box with the same sweep and retune the EQ.
3. Try the wake word over loud music in the finished case, and see if it needs a foam wrap after all.
4. Fill the legs and check how far it tilts before it tips.
5. Give the LED strip a free pin so the bottle lights up again.
6. Stretch the fabric over it.

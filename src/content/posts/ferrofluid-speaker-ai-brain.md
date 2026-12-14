---
title: "The brain behind the speaker: a local AI voice assistant"
description: How the ferrofluid speaker hears me, thinks and answers without the cloud. The models I tried and dropped, a Whisper I fine-tuned on my own voice, the wake word saga, and the tests that kept it honest.
date: 2026-12-15T18:00:00+10:00
topic: web
project: ferrofluid-display
cover: /img/photos/ferrofluid-v2-bottle.webp
video: ''
draft: false
---

The ferrofluid posts so far were about the hardware. But a smart speaker is only as good as the assistant behind it, and mine runs entirely at home: no Google, no Amazon, no cloud. This post is about that side, and about all the experiments it took to get it working.

## What happens when I talk to it

| Step | What does it | Where it runs |
|---|---|---|
| 1. Hear the wake word | A small wake word model | On the speaker itself |
| 2. Turn speech into text | Whisper, fine-tuned on my voice | My home server |
| 3. Fix misheard names | A small correction step I wrote | My home server |
| 4. Understand and act | An AI model, called Jarvis, through Home Assistant | My home server |
| 5. Answer out loud | Kokoro text-to-speech | My home server |

The speaker only listens for its wake word. Everything after that goes to a small computer in my cupboard, and nothing leaves the house.

## Choosing the brain

**First try: a small model on the NPU.** My home server has an AI chip (an NPU) built in, so I started with a small 3-billion-parameter model on it. It handled all 14 of my first test commands, but a command like "turn on the light" took 8–9 seconds from end to end. It also kept telling people it was Claude, until I gave it its own name and identity in its instructions.

**The upgrade: Gemma on the CPU.** After a memory upgrade, I ran a much bigger model, Google's Gemma 4 (26B, a "mixture of experts" model that only uses part of itself per word), on the normal processor. I wrote a test bench from real Home Assistant requests and ran every candidate through it:

| Model | Home Assistant requests | Sensitive-topic questions | Result |
|---|---|---|---|
| Gemma 4 26B | **66 / 66** | **24 / 24** | Picked. About 3 seconds per answer |
| Qwen3 30B | 22 / 66 | 16 / 24 | Answered in words instead of actually doing things |
| Qwen 4 35B | — | — | Tested separately: strong, but mixed other languages into Thai answers |

The sensitive-topic set checks that a model gives straight, factual answers on topics some models refuse or slant. Since 7 December the speaker runs a version of Gemma with those refusals removed.

The small NPU model is still there as a backup. A watchdog checks the main model, switches to the backup if it freezes, and switches back once it recovers.

**What didn't work:** running it on the built-in graphics chip. Under fast back-to-back requests the graphics driver crashed again and again, so the model stays on the processor.

## Answering questions without the internet

For general knowledge, Jarvis looks things up in an offline copy of Wikipedia stored on my NAS, plus a private search engine I run myself for anything recent. The weather has its own report: now, today's high and low, when it'll rain, and the next few days.

One bug was funny: "remind me tomorrow at 7" contained the word "tomorrow", so after setting the reminder it went off and looked up tomorrow's weather too. Reminders now skip the lookup.

## Hearing me properly

Speech-to-text is Whisper, running on the server. Out of the box it got **62 of 84** of my noisy test clips right and took 3.6 seconds. Two changes got it to **77 of 84** in 1.5 seconds:

- **Hints:** Whisper gets a short list of names it should expect, like the artists in my music library.
- **A correction step:** a small program between Whisper and the assistant matches what it heard against my music, my films and the commands it knows. "This is music" becomes "play some music", and a mangled film title becomes the real one.

### Fine-tuning Whisper on my own voice

Then I trained Whisper on recordings of my voice reading commands, plus thousands of generated ones.

- **Version 1** was too eager. It scored 28 of 30 on sentences like the ones it trained on. But on new real commands it forced unclear audio into phrases it knew: "pause the music" came out as "quieter", and "what is this? cancel" became "what is the time?". I didn't use it.
- **Version 2** trained more gently and mixed in ordinary speech so it stayed general. It got 10 of 11 brand-new commands right (stock Whisper: 9) and never forced a trained phrase. That one is live.

## The voice and the personality

The voice is Kokoro, a local text-to-speech model. I mixed two of its voices into one, sped up slightly, so it sounds like its own character. Jarvis also got a short personality in its instructions, so the answers aren't flat.

## What it can do

- Lights and switches around the house
- "Play some music", on the speaker I name or the ferrofluid speaker by default
- Volume: "louder", "quieter" or "volume to 40"
- "Play the news": a short news lineup that changes with the time of day
- "Watch *film* on the TV": finds it in my media library and starts it on the TV
- Weather, timers and reminders
- General questions, from offline Wikipedia

## The wake word saga

Most of the hard problems were about hearing the wake word.

- **The chime cut off my words.** After the wake word the speaker played a chime, then waited before listening, so "what's the time" became "the time". The chime is off.
- **Loud music drowned it out.** Above about 74% volume, the mics heard more music than me. That's why the v2 case puts the mics at the bottom, as far from the speaker as possible.
- **Community wake words** woke up on ordinary conversation, or missed me. I tried several and dropped them.
- **My own "Hey Gemma"** was trained on my voice and on the speaker's own music. It's the best so far: no false wakes while reading aloud, and far better over music.

One lesson: retraining a wake word on music only helps so much. When I recorded what the mic actually hears, my voice was buried so deep under the music that Whisper itself only caught about 2 of 20 tries. The real fix is distance and isolation, not more training.

To test all this fairly, I added a temporary recorder to the firmware that streams what the mic hears to the server. Then I count wakes offline instead of guessing.

## Who's talking?

I also tried recognising who is speaking, using a voiceprint, as a test that only logs a guess and changes nothing. For now I decided everyone gets the same assistant. It's a speaker for the house, not just for me.

## Testing without breaking things

I have a kit for testing phrases: different wordings for the same command, phrases it has never seen, and phrases it should ignore.

I learned the hard way that tests sent to the live assistant really happen: one test turned the kitchen light on. Now model tests run against a copy that answers but doesn't control anything.

Another incident: one evening the speaker timed out on every request. My prompt edits and test requests had changed the start of the prompt, so the model had to re-read all of it (45–75 seconds) instead of using its cache. Normally a command takes a couple of seconds.

## How it was made

Like the rest of this project, I worked on it with Claude (Anthropic's AI). It set up and benchmarked the models, wrote the correction step, the test bench and the training scripts, and ran the tests. I chose the models, the voice and the personality, recorded every training clip, and tested it by talking to it every day.

## What's next

1. Mount the boards inside the v2 case and test the wake word over loud music again.
2. Keep collecting the phrases it mishears, and feed them to the correction step.
3. Decide whether a faster graphics card is worth it for quicker answers.

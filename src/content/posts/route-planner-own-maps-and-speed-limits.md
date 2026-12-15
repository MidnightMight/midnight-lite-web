---
title: "Route planner update: my own map tiles, map styles, traffic lights and missing speed limits"
description: What changed in the ride route planner after launch. Self-hosted map tiles with a usage guard, seven map styles, traffic lights, filling in missing speed limits, and better defaults.
date: 2026-12-15T12:00:00+10:00
topic: web
project: ride-route-planner
cover: /img/uploads/route-planner-map-styles.webp
video: ''
draft: false
---

The [launch post](/blog/ride-route-planner/) covered how the planner works. A lot changed in the days after, mostly from testing routes and finding what the map didn't know. There's now also a full [guide to every option](/projects/ride-route-planner/).

## My own map tiles

At launch, the map pictures came straight from OpenStreetMap's servers. Those are run by volunteers and donations, and their rules ask apps not to lean on them heavily. A route planner that people use every day shouldn't.

So the planner now loads its map from one file of my own: all of SE Queensland in a single file (a "PMTiles" file), stored on Cloudflare. The browser asks for just the small pieces it needs, and Cloudflare's cache serves most of them.

Cloudflare's free storage tier has monthly limits, so I wrote a small guard that checks the usage every hour:

| Usage this month | What happens |
|---|---|
| Under 70% | Nothing |
| 70% | It warns me |
| 90% | It switches my map file off until the next month |

If my map file is off or fails to load, the planner falls back to OpenStreetMap's tiles automatically, so the map never just goes blank.

## Seven map styles

With my own tiles I can draw the map in different styles. The **Map** picker in the corner has:

- **Auto:** light or dark, following your phone or computer.
- **Light**, **Dark**, **Grey**, **White** and **Black**: the plainer ones make the route stand out more.
- **OSM classic:** the familiar OpenStreetMap look, loaded from their servers, only for people who pick it.

Your choice is remembered.

![The same bike ride from South Brisbane towards Toowong in four map styles: Light, Dark, Grey and Black](/img/uploads/route-planner-map-styles.webp)

## Traffic lights

The planner now knows where the mapped traffic lights are. They show as 🚦 on the map, the steps say things like "At the traffic lights, turn left" or "(2 sets of traffic lights)", and each set counts as about 20 seconds of waiting. So when two routes are nearly the same length, it picks the one with fewer lights.

## Missing speed limits

For e-scooters and EUCs, the speed limit decides everything: 60 km/h or less is legal, over 60 km/h isn't. But plenty of roads in OpenStreetMap have no speed limit at all, and at launch the planner kept PMDs off every one of them.

**Filling the gaps.** Often only part of a road is missing its limit. A 600 m stretch of Grandview Road in Pullenvale had none, and that kept e-scooters off the whole road. Now the data builder copies the limit from the connected parts of the same road, and slip roads take it from the road they join. The route still says "speed limit guessed: check the signs".

**Roads with no limit anywhere.** That left about 200 km of main roads with no limit on any part, like Pullenvale Road. By e-scooter, Kenmore to Pullenvale Road was a 23 km detour over fire trails instead of 12 km. I tried two ways to fix it:

1. **Use them only as a last resort.** Better, but it still sent people a long way around a road that's probably fine.
2. **Use them like other main roads, a little less, with a warning.** This is the one I kept.

The warning says to ride them only where signed 60 km/h or less, and has an email link with the road names already filled in. When someone tells me a limit, it goes into the next data build.

![An e-scooter route from Kenmore to Grandview Road: the orange stretch is Pullenvale Road, which has no speed limit in the map, and the panel warns to ride it only where signed 60 km/h or less](/img/uploads/route-planner-speed-limit-warning.webp)

I didn't use Queensland's default limits (50 km/h in town, 100 km/h outside). They only apply to roads with no signs, and main roads are almost always signed.

## Better defaults and small fixes

- **New defaults:** bikeways first, some hills, some footpaths, and a 10-minute break every hour at the best rest stop nearby.
- **Clearer break options:** how often, and how long each break lasts, as two separate choices.
- **Reset options to defaults**, because after trying a few settings it's hard to remember what they were.
- **Location errors explained.** "Use my location" now says why it failed, for example that location services are off or it took too long.
- **Screenshots and answers** on the [tools page](/tools/route-planner/), so you can see what it does before you start.

## How it was made

As with the first version, I built this with Claude (Anthropic's AI). It wrote the code, the data builder changes and the usage guard. I tested the routes and decided how to handle each problem, like the missing speed limits.

## Try it

[Open the ride route planner](/tools/route-planner/), or read the [guide to every option](/projects/ride-route-planner/) first.

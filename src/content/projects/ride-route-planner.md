---
title: Ride route planner
summary: A free route planner for bikes, e-bikes, e-scooters, EUCs and e-skateboards around SE Queensland. Bikeways first, only roads your ride is allowed on, and the hills counted.
status: live
topics: [web]
tags: [Maps, EUC, Bike]
cover: /img/uploads/route-planner-desktop.webp
order: 3
featured: false
started: Oct 2026
skills: Route search, map data processing, web app design
tools: OpenStreetMap, Leaflet, Protomaps, Cloudflare R2, Python
link: /tools/route-planner/
---

## Why I built it

I ride an EUC, and on 1 July 2026 Queensland's rules for e-scooters, EUCs and e-skateboards changed. Every map app I tried either sent me down roads I'm not allowed on, or didn't know what an EUC is. So I built a planner that follows the rules. The story is in the [launch build log](/blog/ride-route-planner/).

[Open the route planner](/tools/route-planner/). It's free, there's no account, and it works on a phone.

## Quick start

1. **Pick how you ride:** bicycle, e-bike, or e-scooter / EUC / e-skate. This decides which roads and paths are legal for you.
2. **Set the start (A) and finish (B).** Search for a place, tap the map, or use your location.
3. **Add stops** with **+ Add stop** if you're going somewhere on the way.
4. **Read the route:** distance, time, climbing, the elevation profile, warnings and turn-by-turn steps.
5. **Take it with you:** Google Maps, GPX, or a printout.

The first visit downloads the map data (about 7 MB). After that your browser keeps it, and routes take a fraction of a second.

![On a phone: pick how you ride, then the route with a stop on the way](/img/uploads/route-planner-phone.webp)

## Where it works

Brisbane, Ipswich, Logan, the Gold Coast, Moreton Bay and Redland: roughly from Caboolture and Bribie Island down to Coolangatta, and from Ipswich to the bay. The start, stops and finish have to be inside the dashed box on the map.

## Ride types and the rules

| Ride type | Roads | Footpaths | Default speed |
|---|---|---|---|
| Bicycle | Any road unless signed "no bicycles" | Yes, give way to pedestrians | 22 km/h |
| E-bike | Like a bicycle | Yes, 12 km/h | 25 km/h |
| E-scooter, EUC or e-skate | Only 60 km/h or less; on faster roads only separated bike lanes | Yes, 12 km/h | 20 km/h |

One-way streets apply to everyone. Bicycles can use contraflow lanes where they're signed; PMDs can't.

Under the options there's a **Rules used** table. It lists every kind of path and road, whether your ride may use it, and what the planner does with it, plus the date I last checked the rules and links to the qld.gov.au pages.

## Route options

Every option is saved for each ride type, so your e-scooter settings don't change your bike ones. **Reset options to defaults** puts them back.

| Option | Choices | What it does |
|---|---|---|
| Roads | **Bikeways first**, Paths (roads if needed), Quiet streets OK, No roads, Any legal road | How hard it avoids roads. "No roads" can fail if there's no path all the way. |
| Hills | Don't mind, **Some**, Avoid | How much extra a climb costs. "Avoid" takes longer, flatter routes. |
| CityCat and ferries | **Use if quicker**, Avoid | Times include about 10 minutes waiting to board. Check the timetable. |
| Breaks | No breaks, Every 30 min, **Every hour**; 5, **10** or 15 minutes | Puts each break at the best rest stop near that point and adds it to the trip time. |
| Footpaths | Fine, **Some**, Avoid | How much it uses footpaths compared with shared paths. |
| Surface | Any, **Avoid rough**, Sealed only | Gravel, dirt and grass. |
| Paths signed "no bicycles" | **Avoid**, Never | Some paths only have the sign in the map. |
| Prefer lit paths (night) | On or off | Prefers paths mapped with street lights. |
| Cruising speed | Slider | Used for trip times. |
| Battery use on the flat | Slider (e-bikes and PMDs) | Used for the battery estimate. Climbs add to it. |

The defaults are in **bold**.

## Reading the route

- **Summary:** distance, riding time, total time with breaks, climb and descent, and the steepest grade.
- **Battery estimate** (e-bikes and PMDs): a rough figure from your Wh/km setting and the climbs. Treat it as a guide.
- **Elevation profile:** from Geoscience Australia's LiDAR model of the bare ground, so trees and roofs don't add fake hills.
- **Rest stops** are rated out of 5 stars for toilets, water, shelter and seats, for example "Rest stop (3.5/5⭐)". The stars are worked out from the map, not from reviews, and a toilet may be out of order.
- **Traffic lights** show as 🚦 on the map and in the steps. Each one counts as about 20 seconds of waiting.
- **Warnings** appear when you'll walk a "dismount" section, use a ferry, or ride a road whose speed limit isn't in the map ("speed limit not mapped: check the signs").
- **Turn-by-turn steps** each have a Street View link, so you can see the turn before you ride it.

![An e-scooter route with a warning: the orange stretch is a main road with no speed limit in the map](/img/uploads/route-planner-speed-limit-warning.webp)

![The rules table, turn-by-turn steps with a rest stop, and the Google Maps parts](/img/uploads/route-planner-panels.webp)

## Taking it with you

- **Google Maps:** the route is split into parts that Google can follow (a start, up to 9 pins and a finish). Each part ends at a rest stop, so you're never switching links in the middle of a busy path.
- **GPX:** for a bike computer or a phone app.
- **Print or save as a PDF:** large text, an overview map with the profile, a close-up of each turn with an arrow, and a QR code for each Google Maps part.
- **Share:** the page address updates as you plan, with your ride type, points and any options you changed. Copy it to share the route or come back to it later.

![The printout: overview map and profile, QR codes for the Google Maps parts, and turn close-ups](/img/uploads/route-planner-printout.webp)

## The map

- **Full screen** gives the map the whole window. On a computer the **Expand** button widens the panel and shrinks the map to a corner.
- **Map style:** the "Map" picker in the corner switches between Auto (follows your device's dark mode), Light, Dark, Grey, White, Black and OSM classic. Your choice is remembered.

![The same ride in four map styles: Light, Dark, Grey and Black](/img/uploads/route-planner-map-styles.webp)

## Privacy

- The route is worked out in your browser. Your start, stops and finish aren't sent to me.
- Place searches, and the street names looked up for points you tap, go to [Photon](https://photon.komoot.io) (komoot).
- The map pictures come from my own map file on Cloudflare. Like any online map, loading them shows which area you're looking at. OSM classic loads OpenStreetMap's own tiles instead.
- Your options and map style are saved in your browser only.

## What it can't know

- Map data can be wrong or out of date.
- "No PMD" signs and council bans (some malls, esplanades and jetties) are rarely mapped.
- Some main roads have no speed limit in the map. The planner warns you on those.
- Shared e-scooter companies have their own no-ride and slow zones.
- Weather, roadworks and closures.

**Signs on the ground and the road rules always win.** You're responsible for riding legally and safely.

## Help me fix it

If a rule looks out of date, a path is wrong, or you know the speed limit of a road the map is missing, email me. The planner's warnings include an email link with the road names already filled in. Speed limits people send me go into the next data update.

## Data and credits

- Paths and roads: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- Elevation: © Geoscience Australia (CC BY 4.0), and Copernicus DEM (© ESA) where there's no LiDAR.
- Map style: [Protomaps](https://protomaps.com).
- Place search: Photon by komoot.

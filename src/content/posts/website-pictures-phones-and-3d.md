---
title: "Website update: bigger pictures, phone thumbnails and 3D models"
description: Build logs got room for photos, phones got tap-to-enlarge thumbnails, videos play in the lightbox, and a 3D model of the ferrofluid speaker now sits inside a post.
date: 2026-12-15
topic: site-updates
project: this-website
cover: /img/uploads/website-post-3d-view.webp
video: ''
draft: false
---

The ferrofluid speaker build log was the first post with lots of real photos, a video and a 3D model. The site wasn't ready for that, so it got an update at the same time.

## More room for pictures

On a computer the text stays in a comfortable reading column, but pictures and videos now use the full width of the page. Tall phone photos are capped so they still fit on the screen.

![A build log on a computer, with a photo of the ferrofluid speaker opened full screen in the lightbox](/img/uploads/website-lightbox.webp)

Click any picture to open it full screen. The arrows step through every picture in the post.

## Thumbnails on phones

On a phone, a post full of tall photos turned into a lot of scrolling. Now every picture and video shows as a small thumbnail with a "Tap to enlarge" or "Tap to play" label. A tap opens it full screen, and videos play right there, not in a new tab.

![On a phone: the home page, a build log with thumbnails, and a video playing full screen](/img/uploads/website-phone.webp)

## 3D models in a post

A post can now hold a 3D model you can turn, zoom, spread apart or cut in half. It's about 2 MB, so it only loads when you press **Open the 3D view**. Until then you just see a picture of it.

![The ferrofluid speaker's 3D model inside a build log, with the parts spread out and labelled](/img/uploads/website-post-3d-view.webp)

Try it in the [ferrofluid speaker v2 build log](/blog/ferrofluid-speaker-v2/).

## Photos and privacy

- **Photos** go through a small script before they're added. It shrinks them for the web and strips the hidden camera data, including GPS location.
- **Videos** from my bench have their sound removed, so there's no copyrighted music in them and no recordings of my voice.
- **AI training crawlers** are blocked in the site's robots.txt. Search engines can still find the site.

## Also new

- **Instagram:** the site now links to [@midnight_lite_labs](https://www.instagram.com/midnight_lite_labs/).
- **EUC ride log viewer:** step-by-step instructions with screenshots, a sample ride to try, and a FAQ. The trip distance now shows the ride itself, not the wheel's whole odometer.
- **Route planner:** screenshots on its page, and a map style picker.

![The tools page with the bike and e-scooter route planner and the EUC ride log viewer](/img/uploads/website-tools.webp)

## How it was made

As with the rest of the site, I worked on this with Claude (Anthropic's AI). It wrote the code and took the screenshots. I decided what the site needed and checked it on my own devices.

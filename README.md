# Batman Cluster — Gotham Nightfall V3

An unofficial Batman-inspired design concept for the 2019 BMW M850i G15 digital instrument cluster.

## Preview

Open `index.html` in Chrome, Safari or Edge. No dependencies or internet needed.

## Install as a standalone app

Run `python3 -m http.server 8080` from this project directory, open
`http://localhost:8080` in Chrome or Edge and use the browser's app-install option.
Once installed and loaded, the app works offline. On iPhone, host the files on
an HTTPS site and use Safari's Add to Home Screen menu.

Use Fullscreen for the cluster-only viewing experience.

Nightfall fills the viewport by default. The animated scene features a sweeping
Bat-Signal, moving bats, rain, fog and a Gotham skyline. Open MENU to pause scenery,
control simulated gauges, launch the driving demo, or enter browser fullscreen.

- Amber-on-black gauges and original bat-inspired emblem
- Simulated 0–200 mph speedometer and 0–8,000 RPM tachometer
- Animated demo, gear display, comfort and sport themes
- Manual speed and RPM sliders

## Scope

The separate `batman-decor.svg` is a transparent, animated artwork asset,
with no gauges, vehicle communication, or installer. It is intended for
desktop preview and evaluation by a theme developer. Its central artwork
is clipped to a small rectangle; a vehicle-specific safe placement and
compatibility assessment would still be required.

This is an offline visual prototype. The numbers, gear and vehicle status are simulated. It is not a BMW DKOMBI firmware package, a vehicle diagnostic tool, or a replacement for the original instrument display. Do not use it as a driving instrument.

## Project layout

- `index.html`: display and styling
- `cluster.js`: simulated gauge rendering and interactions

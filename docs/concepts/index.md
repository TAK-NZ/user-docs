# What is TAK?

TAK stands for **Team Awareness Kit**. It's a "dots on a map" technology: a live, shared map where every responding unit, vehicle, aircraft, hazard, and point of interest is visible to everyone who's looking at the same channel.

TAK was originally developed by the US Air Force Research Laboratory for military use, and was adopted by the US Department of Homeland Security from 2017 onwards for disaster response coordination between agencies. It has since become the standard shared situational awareness platform for public safety agencies internationally, precisely because it solves a problem every emergency response has: **knowing who is where, in real time, across agencies that don't normally share a radio channel or a records system.**

TAK.NZ brings this same platform to New Zealand, tailored for our agencies, our regions, and the way our emergency response actually works.

## The problem TAK solves

During a multi-agency response — a wildfire, a flood, a search and rescue operation, a major traffic incident — every agency involved usually has its own radios, its own mapping tools, and its own way of tracking its people. That means:

- FENZ can see FENZ crews, but not where Police or LandSAR are operating
- Coordinating in the same physical area, agencies still spend time on the radio just confirming positions
- Hazard information (fire perimeters, flood extents, road closures) has to be relayed verbally or shared as static PDFs and screenshots, which go out of date immediately

TAK addresses this by giving every responder — regardless of agency — a live position on a **single shared map**, along with the ability to draw, annotate, chat, and share data layers on top of it.

## Core concepts

New to a term? The [Glossary](glossary.md) has short definitions.

### :material-map-outline: Common Operating Picture (COP)

The Common Operating Picture is the shared map itself: everyone's position, plus any markers, shapes, hazard overlays, or data feeds that have been added to the channels you're subscribed to. Everyone looking at the same channel sees the same COP, updated in real time.

### :material-crosshairs-gps: Cursor on Target (CoT)

Every dot on the map — a person, a vehicle, an aircraft, a marker — is represented internally as a small piece of data called **Cursor on Target (CoT)**. CoT is the common "language" that lets the TAK.NZ app, CloudTAK, ATAK, TAK Aware, TAKX, external sensors (like ADS-B aircraft feeds), and the TAK Server all talk to each other, regardless of which client or device produced the data. You don't need to understand CoT to use TAK.NZ, but it's why data flows so easily between very different types of devices and feeds.

### :material-server-network-outline: TAK Server

The TAK Server is the central hub that all clients connect to. It's what makes the "shared" part of the Common Operating Picture possible — it receives position updates, chat messages, and data from every connected client, and distributes them to everyone else who should see them, based on channel membership. TAK.NZ operates and manages this infrastructure so agencies don't have to run their own.

### :material-radio-tower: Channels

Channels work like radio channels: to see other users, you both need to be on the same channel. TAK.NZ splits regional coordination into **Response** channels (Emergency Services only) and **Coordination** channels (all agencies), plus **organisation** channels for internal agency use — designed specifically around how NZ agencies coordinate. See [Channel Structure](channels.md) for the full breakdown.

### :material-devices: Clients

A client is the app you actually use to view and interact with the Common Operating Picture:

| Client | Platform | Best for |
|---|---|---|
| **TAK.NZ app** | iPhone, iPad and Android | Field operators. Sign in with your TAK.NZ account |
| **CloudTAK** | Any web browser | Quick access, no install, desktop dispatch/coordination |
| **ATAK** | Android phone/tablet | Advanced use: plugins and the fullest toolset |
| **TAK Aware** | iPhone/iPad | Advanced use on Apple devices |
| **TAKX** | Windows and Linux | Command post or vehicle-mounted displays |

All of these clients connect to the same TAK Server and show the same underlying data — they just present it differently depending on the device. See [Choosing a Client](../clients/index.md) for a full comparison.

### :material-palette-outline: Callsigns and colour coding

Every user on the map has a standardised callsign (e.g. `FENZ-AUK-JSmith`) and appears as a colour-coded dot showing their operational function (Red for fire and rescue, Blue for police, Green for health and ambulance, and so on). The callsign tells you who someone is; the colour tells you what they do. This lets you identify who you're looking at on the map at a glance, even during a large multi-agency response. See [Callsigns](callsigns.md) and [Colour Coding](colour-coding.md) for the full schema.

## Next steps

Ready to get hands-on? Head to [Getting Started](../getting-started/index.md) to create your account, or read on to [Connecting Agencies](tak-nz-network.md) to understand how New Zealand's specific deployment is put together.

---
description: How to access and use CloudTAK, TAK.NZ's browser-based client, including first login, drawing tools, overlays, and channels.
---

# CloudTAK

CloudTAK is TAK.NZ's browser-based client. It is the fastest way onto the Common Operating Picture, with no installation. If you're new to TAK.NZ, start here.

!!! abstract "In short"
    Go to [map.tak.nz](https://map.tak.nz/), sign in with your TAK.NZ account and allow your location. Then turn on your channels, and use the pencil for drawing tools and the menu for everything else.

!!! tip "On a phone or tablet?"
    The [TAK.NZ app](tak-nz-app.md) is the same CloudTAK interface in a native app. It signs in the same way, and adds background position sharing, a Data saver mode and offline maps. Everything on this page applies to it too.

## Accessing CloudTAK

The quickest way in is to go directly to [https://map.tak.nz/](https://map.tak.nz/) and log in there — no download or install required.

Alternatively, if you're already in [Team Manager](../getting-started/index.md) at [https://team.tak.nz/](https://team.tak.nz/), select **CloudTAK** from your Dashboard to get there the same way.

CloudTAK works in any modern browser on desktop, tablet, or mobile, though a larger screen makes it easier to work with overlays and drawing tools.

## First login

Your **callsign**, **role**, and **marker colour** are all set from your Team Manager profile when you first sign in — you won't be asked to set these yourself:

1. **Callsign**: follows the TAK.NZ [Callsigns](../concepts/callsigns.md) schema (`[ORG]-[REGION]-[SUFFIX]`), for example `FENZ-AUK-JSmith`. If it needs correcting, ask your team admin to update it in Team Manager — see [Team Administration](../getting-started/team-administration.md).
2. **Role**: starts as the role in your TAK Profile (Team Member, Team Lead, Medic, etc.). Change it yourself when your role changes, for example to a CIMS role. See [Setting your role](../concepts/colour-coding.md#setting-your-role).
3. **Marker colour**: set automatically based on your organisation. See [Colour Coding](../concepts/colour-coding.md) if you want to understand why your dot is the colour it is.
4. When prompted, select **Allow** so CloudTAK can access your location. If your device doesn't have GPS (e.g. a desktop browser), you'll need to set your location manually — click the location button in the bottom-left corner and select your position on the map.

## Moving around the map

![CloudTAK on a desktop browser: the map, the map controls on the left, and the menu icons on the right](../assets/images/cloudtak/cloudtak-map.webp)


- **Pan**: click and drag.
- **Recenter on yourself**: click your callsign, or click the location button.
- **Rotate**: hold Ctrl and drag left or right.
- **Change perspective (tilt)**: hold Ctrl and drag up or down.
- **Zoom**: use the mouse wheel, or the **+**/**−** buttons in the map controls on the left.
- **Search for an address**: click the search icon at the top of the map controls on the left, similar to a normal navigation app. Selecting a result recentres the map on that location.

## The basics

### Channels

![The Channels panel](../assets/images/cloudtak/cloudtak-channels.webp){ align=right width=300 }


Click **Channels** to see what's available to your account. Some channels are already enabled for you by default.

- Channels work like radio channels — to see other users, you both need to be on the same channel.
- **Response channels** (e.g. `Response - Canterbury`) are the primary coordination layer for typical multi-agency incident response, restricted to Emergency Services agencies.
- **Coordination channels** (e.g. `Coordination - Canterbury`, or `Coordination - All of New Zealand`, `Coordination - All of North Island` and `Coordination - All of South Island`) are open to all agencies, including lifeline utilities and welfare organisations. Coordination moves here when an incident escalates into a wider, declared disaster.
- **Organisation channels** (e.g. `FENZ`, `NZP-WGN`) are for internal agency coordination without broadcasting to everyone else.

See [Channel Structure](../concepts/channels.md) for the full breakdown of who has access to Response versus Coordination channels.

Each channel shows two icons:

- An **eye** icon — open means the channel is on and sharing your location with everyone else on it; a slash through it means your presence is hidden from that channel.
- An **arrow** icon — a plain arrow means users on that channel can see each other; an arrow with a slash means the channel only supplies data (e.g. aircraft or hazard feeds) without mutual user visibility.

Your list of channels is unique to your account — some are created by your agency administrator and limited to your organisation, while others are shared across agencies for mutual aid. Only turn on mutual aid channels when you actually need them, and follow your agency's own policy on this.

!!! tip
    When you enable a new channel, wait 20–30 seconds for the map to populate with its icons and shapes.

### Basemaps

Open **BaseMaps** from the menu to change the map style. Pick whichever basemap best suits the task at hand — imagery, topographic, or a simplified view.

### Map icons

Click on any icon on the map (for example, a flood gauge or a hazard marker) and read the **Remarks** field for additional detail about that item.

### Draw Tools

![The Drawing Tools menu](../assets/images/cloudtak/cloudtak-draw-tools.webp){ align=right width=300 }

Click the pencil icon in the top bar to open the drawing tools:

| Tool | What it does |
|---|---|
| **Coordinate Input** | Places a marker at coordinates you type in |
| **Range & Bearing** | Draws a line at a specified bearing and distance from a chosen point |
| **Range Rings** | Draws rings at specified distances from a point — useful for evacuation planning, searches, or manhunts |
| **Quick Pic** | Takes a photo with your device's camera and adds it to the map as a marker |
| **Draw Point** | Drops a marker from a choice of icons at a location you click |
| **Draw Line** | Places points to form a straight line; double-click to finish |
| **Draw Polygon** | Places points to form any shape; double-click the last point to close it |
| **Draw Rectangle** | Drop two points to set the height, then a third to set the width |
| **Draw Circle** | First click sets the centre, second sets the radius |
| **Draw Sector** | First click sets the centre, second sets the perimeter of the sector |
| **Lasso Select** | Draw a lasso around existing features to select them for sharing, deleting, or adding to a Data Package or Data Sync |
| **GeoJSON Import** | Imports a smaller GeoJSON file directly as editable features (these appear under **Features**, not as a toggleable overlay) |

Once a marker or shape is placed, click it to open its **radial menu** with options to edit, drag to reposition, lock (useful for tracked assets like aircraft or GPS trackers), delete, or open the side panel to edit its name, coordinates, icon, notes, attachments, or share it with other users. All shapes share a common radial menu for editing colour, opacity, line style, and centre coordinates.

CloudTAK supports many iconsets, selectable via a feature's **Style → Select Icon** menu. Specialty iconsets may not render correctly on other TAK clients — if unsupported, they typically show as a plain yellow clover icon on ATAK, TAK Aware, or TAKX instead.

### Features

Open **Features** from the menu to see everything you've created, or that's been shared with you. Click a feature to snap the map to it. Every feature here is editable, and recently deleted features can be recovered.

### Overlays

Open **Overlays** to toggle data layers on or off using the eye icon. Click the **+** button to add pre-existing overlays such as NOAA-style radar, cell coverage maps, or boundary layers, depending on what's configured for TAK.NZ. Files you've imported can also be added here as overlays (see **Imports** below).

### Contacts

![The Contacts panel](../assets/images/cloudtak/cloudtak-contacts.webp){ align=right width=300 }


Open **Contacts** to see everyone online, plus anyone who recently disconnected. Use the filter/search bar to find a specific person. Clicking an online contact recentres the map on their position; clicking the chat bubble next to their name opens a direct chat with them.

### Data Sync (Missions)

CloudTAK supports Data Sync — TAK.NZ calls these **Missions**. A Mission is a shared "folder" hosted on the TAK Server, synchronised in real time to everyone subscribed. To create one, click the **+** button under Data Sync, name it, choose which channel(s) it's available on, and (optionally) set a password and roles (Owner, Subscriber, or Viewer). Selecting **Make Active** means anything you create in CloudTAK from then on is automatically added to the Mission.

This page covers the CloudTAK-specific controls; for the full concept and cross-client workflow (roles, adding content, sync status, deletion), see [Data Sync & Missions](../data-sync/index.md) and [Using Missions](../data-sync/using-missions.md).

### Data Packages

A Data Package bundles a set of features to share with other TAK users as a single unit — useful for things like a set of staging area markers or a hazard overlay.

To create one: use the **Lasso Select** tool to select features, click the three dots on the resulting menu, then **New Data Package**. Name it and choose which channel(s) it's available on; you can optionally attach a file.

!!! note
    Data Packages are cleared from the server every two months by default. Add `#permanent` under **Hashtags** if you want a package to stay available indefinitely.

To import an existing Data Package: make sure the right channel is active, select the package, and click **Import Package**. If it includes a file (e.g. a `.kmz`), select it under **Import Results** to add it to your overlays.

### Videos

Use the **Streams** tab to view any video feeds currently available on your channels. A "Video Server Error" usually means the stream isn't currently broadcasting, or isn't in a supported format. Use the **Leases** tab to set up a video lease and broadcast your own stream (for example, from a UAS) to other users on your channel.

To connect a drone, camera or encoder, and to show its picture and your markers together, see [Video](../integrations/video/index.md).

### Chat

Open **Chat** to see all your current conversations, including [RELAY](../reference/relay.md), TAK.NZ's built-in AI assistant. Click the **+** button to start a new chat.

### Routes

Create and save a route between two points — either freehand (**No Snapping**) or snapped to roads and trails (**Roads & Trails**). Click once to start the route and again to finish; routes can be edited and shared like any other feature.

### Uploaded Files & Imports

Files you've imported appear under **Uploaded Files**. Selecting one lets you add it to the map as an overlay (toggle it via **Overlays**), download it, add it to a Data Sync or Data Package, or rename/delete it. Use **Imports → New Import** to upload a new file from your device.

### Settings

![The Settings menu](../assets/images/cloudtak/cloudtak-settings.webp){ align=right width=300 }


Open **Settings** to change your device preferences and unit type (e.g. metric vs imperial) at any time. You can change your [role](../concepts/colour-coding.md#setting-your-role) here. Your callsign and colour are managed centrally in Team Manager — see [First login](#first-login) above.

## Tips for getting comfortable

- You can't break anything by clicking around — explore freely.
- Start with a small number of channels active (your region, plus your organisation) rather than everything at once, to avoid a cluttered map.
- If something looks wrong or missing, wait — CoT updates can take a few seconds to reach every client.

## Learning more

This page covers CloudTAK as configured for TAK.NZ. For the complete upstream CloudTAK user guide (which this page is adapted from), see:

- :material-web: [CloudTAK User Guide](https://docs.cloudtak.io/user/): official CloudTAK documentation

## Next steps

Once you're comfortable with the basics, explore [Data Sync & Missions](../data-sync/index.md) or check the [Concepts](../concepts/callsigns.md) section for callsigns, channels, and colour coding.

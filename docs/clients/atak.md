# ATAK (Android)

![ATAK logo](../assets/images/clients/atak-logo.webp){ .tak-client-logo }

ATAK (Android Team Awareness Kit) is the most feature-complete TAK client. It runs on Android phones and tablets and has a large plugin ecosystem.

!!! abstract "In short"
    Install ATAK from TAK.gov, enrol it by scanning a QR code from Team Manager, then install the **Data Sync** plugin. Most people can use the [TAK.NZ app](tak-nz-app.md) instead, which needs no enrolment.

ATAK is an [advanced client](index.md#advanced-clients). The [TAK.NZ app](tak-nz-app.md) covers the day-to-day tools and signs in with your TAK.NZ account, with no enrolment. Choose ATAK when you need its plugins or its fuller toolset.

## Installing ATAK

1. Install ATAK from [TAK.gov](https://tak.gov/products/atak-civ), the official distribution channel. Team Manager's Downloads page links to the same place. The Google Play version of ATAK is usually behind the TAK.gov one, so use TAK.gov.
2. Open the app. The first time it runs, ATAK will:
    - Generate an encryption passphrase automatically (you can change this later under **Settings > Callsign and Device Preferences > Encryption Password**)
    - Ask you to accept the End User License Agreement (EULA)
    - Request permissions for location, storage, camera, and other device features ATAK needs to function
3. You'll land on the **TAK Device Setup** screen. You can adjust these settings later, so don't worry about getting everything right immediately.

## Enrolling your device

The fastest way to connect ATAK to the TAK.NZ server is by scanning a QR code, rather than manually typing in server addresses and credentials.

1. Log in to [Team Manager](../getting-started/index.md) and open the **Enrollment** page (or click **Enroll Advanced Client** on your Dashboard).
2. Click **Generate Enrollment Data**, then select the **ATAK** tab. This creates a one-time enrollment code, valid for 30 minutes, shown as a QR code (and, if needed, a one-time username and password shown alongside it).
3. On your Android device, open ATAK and go to the server connection screen (usually presented automatically on first launch, or under **Settings > Network Preferences > TAK Servers**).
4. Select the option to scan a QR code, then scan the code shown in Team Manager.
5. ATAK will connect to the TAK.NZ server and enrol your device automatically.

<figure class="tak-video" markdown="span">
  <video controls muted loop playsinline preload="metadata" poster="../../assets/videos/enrol-advanced-client.jpg" aria-label="Screen recording: open Team Manager, click Enroll Advanced Client, then Generate Enrollment Data to show the QR code">
    <source src="../../assets/videos/enrol-advanced-client.mp4" type="video/mp4">
  </video>
  <figcaption>Recording: creating an enrolment code in Team Manager (about 10 seconds, no sound). The data is made up.</figcaption>
</figure>


![The ATAK tab of Team Manager's Enrollment page, with the QR code to scan](../assets/images/team-manager/enroll-atak.webp)

After enrolling, the server shows in **Settings > Network Preferences > TAK Servers** with a green dot when connected.

![ATAK's TAK Servers list with the TAK.NZ server connected](../assets/images/atak/atak-server-connected.webp)

Once enrolled, your position will start reporting to the TAK Server (subject to your active channels) and you'll be able to see other users, markers, and overlays on the map.

!!! tip "Enrolling directly from your Android device"
    Team Manager works fine in a mobile browser too. If you open the Enrollment page directly on the Android phone or tablet you're enrolling, you'll see a direct "Enroll this device now" link instead of a QR code — you can skip scanning entirely. The QR code is only needed when enrolling from a separate device (you can't scan your own screen).

## Renewing your certificate

Your device's certificate is valid for one year. Team Manager emails you as it gets close to expiring. Once it expires, ATAK can no longer connect to TAK.NZ, and the small TAK icon above your callsign, at the bottom right of the map, shows a red dot instead of a green one.

![The bottom right of the ATAK map, with an arrow pointing at the TAK icon and its red dot above the callsign](../assets/images/atak/atak-server-disconnected.webp){ width=260 }

To renew, before or after the certificate expires, [enrol your device](#enrolling-your-device) again with a new QR code from the Enrollment page.

A red dot means ATAK is not connected, whatever the cause. Check that your device has internet access before you renew.

## Installing the Data Sync plugin

After you enrol, install the **Data Sync** plugin. It is what lets ATAK share Missions and files with your team, and ATAK can't install it for you.

1. In ATAK, open **Tools**, then **Plugins**.
2. Tap **Sync Now**.
3. Find **Data Sync** in the list (look for the two blue arrows) and tap **Install**.

![The ATAK Plugins screen with the Data Sync install prompt](../assets/images/atak/atak-plugins-data-sync.webp){ align=right width=260 }

Tapping **Data Sync** shows its description and an **Install** button.

![The ATAK Plugins screen with Data Sync loaded](../assets/images/atak/atak-plugins-installed.webp){ align=right width=260 }

When the install finishes, Data Sync shows **Status: Loaded**.

*Your screen may differ with your ATAK version, plugins and toolbar layout.*

## The basics

### Your Self-Marker

![The ATAK map screen with six numbered areas: toolbar, menu, Self-Marker, accuracy circle, another user and your position readout](../assets/images/atak/atak-map-overview.webp){ width=260 }
*The map screen. Your screen may differ with your ATAK version, plugins and toolbar layout.*

In the screenshot: **(1)** the toolbar, **(2)** the menu, **(3)** your Self-Marker (the blue arrowhead), **(4)** its accuracy circle, **(5)** another user, shown as a coloured circle with a role letter inside, and **(6)** your callsign, position and speed.


By default, your position is shown as a blue arrowhead with a white outline. Other users appear as colour-coded circles based on their organisation (see [Colour Coding](../concepts/colour-coding.md)), with letters or a symbol inside indicating their role — for example, **TL** for Team Lead, **HQ** for Headquarters, **+** for Medic.

- A **solid** marker means the user has GPS reception.
- A marker with a **diagonal line** means GPS location isn't currently available for that user.

You can customise the appearance of your own marker under **Settings > Display Preferences > My Location Color/Size**.

### Placing markers (Point Dropper)

Use the **Point Dropper** tool to place a standardised marker on the map:

1. Select the Point Dropper icon from the toolbar.
2. Choose an affiliation (Unknown, Neutral, Red, Friendly) and an icon from the palette.
3. Tap a location on the map to drop the marker.

![The Point Dropper panel, with four affiliation choices](../assets/images/atak/atak-point-dropper.webp){ width=260 }
*Point Dropper: choose an affiliation, then tap the map. Your screen may differ with your ATAK version, plugins and toolbar layout.*

You can long-press a location instead to manually enter coordinates, and edit a marker's details (name, type, remarks, status) afterwards using its radial menu.

### The radial menu

![The radial menu open around a marker](../assets/images/atak/atak-radial-menu.webp){ width=260 }
*The radial menu on a marker. Your screen may differ with your ATAK version, plugins and toolbar layout.*

Tapping any marker or your own Self-Marker brings up a **radial menu** with quick actions — Fine Adjust (reposition), Details, Send, Delete, and more, depending on the marker type. Long-press specific radial options (like Fine Adjust) to open sub-menus with additional controls.

### Channels

Manage which channels you're subscribed to under **Settings** or via the channel/groups selector, depending on your ATAK version. See [Channel Structure](../concepts/channels.md) for how TAK.NZ's Response, Coordination, and organisation channels work.

### GeoChat

Use **GeoChat** to send messages to individuals or groups. Messages are tied to geographic context, so you can see where a message originated. GeoChat is also where you can talk to [RELAY](../reference/relay.md), TAK.NZ's built-in AI assistant — just message RELAY like you would any other contact.

![A GeoChat conversation with the RELAY bot](../assets/images/atak/atak-geochat.webp){ align=right width=260 }

### Overlay Manager

The **Overlay Manager** organises everything on your map — markers, shapes, data packages, hashtags, and more — into categories you can filter and search. This is a good place to find something you know is on the map but can't immediately see.

![The Overlay Manager, listing the categories of items on the map](../assets/images/atak/atak-overlay-manager.webp){ align=right width=260 }

### Data Sync (Missions)

![Illustration of a Data Sync feed dashboard](../assets/images/atak/atak-data-sync-dashboard.webp){ width=260 }

*A Data Sync feed: its status (1), the five tools (2) and the items by type (3). This is an illustration, not a screenshot. Your screen may differ with your ATAK version, plugins and toolbar layout.*

ATAK's **Data Sync** plugin (installed [above](#installing-the-data-sync-plugin)) lets you join or create a Mission to share map items, files, photos, and updates with your team in real time, including while offline (changes sync when you reconnect). See [Data Sync & Missions](../data-sync/index.md) for a full walkthrough.

![The Create New Feed dialog in the Data Sync plugin](../assets/images/atak/atak-create-feed.webp){ align=right width=260 }

To create a feed, give it a name and choose the server. The optional fields let you pick a channel and the default role for people who join.

## Learning more

ATAK has a large feature set beyond the basics above — including routes and navigation (Bloodhound), drawing tools, CASEVAC, video feeds, and elevation tools. For the full picture, download the official reference guides:

- :material-file-pdf-box: [ATAK Software User Manual (PDF)](../assets/downloads/atak-user-guide-5.9.pdf): the complete ATAK manual, covering every tool in detail
- :material-file-pdf-box: [ATAK Data Sync User Guide (PDF)](../assets/downloads/atak-data-sync-user-guide-5.9.0.pdf): a focused guide to the Data Sync plugin covered in [Data Sync & Missions](../data-sync/index.md)

## Next steps

- [Data Sync & Missions](../data-sync/index.md): sharing map items with your team
- [Callsigns](../concepts/callsigns.md) and [Colour Coding](../concepts/colour-coding.md) — understanding what you see on the map

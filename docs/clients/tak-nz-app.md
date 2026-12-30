---
description: How to install and set up the TAK.NZ app for iPhone, iPad and Android, and how to share your position, save mobile data and use offline maps.
---

# TAK.NZ app (iPhone, iPad and Android)

The TAK.NZ app is TAK.NZ's own app for phones and tablets. It is the recommended way to use TAK.NZ in the field. You sign in with your TAK.NZ account, so there is no certificate to enrol and nothing to renew.

!!! abstract "In short"
    Get the app from [app.tak.nz](https://app.tak.nz), choose the TAK.NZ server and tap **Sign in with SSO**. The app keeps sharing your position with the screen off, has a Data saver mode and stores offline maps. New here? Follow [Your first 10 minutes](../getting-started/first-10-minutes.md).

The app looks and works like [CloudTAK](cloudtak.md), TAK.NZ's browser client, with extras that matter on a phone: it keeps sharing your position while the screen is off, it has a Data saver mode for poor connections, and it can store maps on the device.

!!! note "ATAK, TAK Aware and TAKX"
    These apps are for people who need the extras of the wider TAK ecosystem, such as ATAK plugins. See [When to use ATAK](#when-to-use-atak-instead) below.

## Installing the app

The app isn't in the App Store or Google Play yet. Go to **[app.tak.nz](https://app.tak.nz)** on your phone for the current install links.

## First sign-in

1. Open the app. The first screen lists the servers you can connect to. Choose the TAK.NZ server for your area. If your agency gave you a different server address, you can type it in instead.
2. Tap **Sign in with SSO**. The app opens the TAK.NZ sign-in page.
3. Sign in with your TAK.NZ account: your password, then your passkey, authenticator app or a recovery code. Haven't set these up yet? See [Create Your Account](../getting-started/index.md).
4. When asked, allow the app to use your **location** and to send **notifications**. Location is how your team sees you on the map. Notifications are how you receive chat messages and alerts when the app is closed.

Your callsign, role and colour are set from your Team Manager profile. You aren't asked to set them, and you can [change your role](../concepts/colour-coding.md#setting-your-role) at any time. See [Callsigns](../concepts/callsigns.md) and [Colour Coding](../concepts/colour-coding.md).

!!! tip "Using more than one device"
    You can sign in on a phone, a tablet and a browser at the same time. Only one of them shares your position at a time. If a second device has a location, it takes over when you pause sharing on the first.

## Finding your way around

![The TAK.NZ app map screen with three numbered areas](../assets/images/app/tak-nz-app-map.webp){ width="300" align=right }

The map fills the screen. Three areas matter most:

1. **Top bar.** The current Data Sync, notifications (the bell), drawing tools (the pencil) and the **main menu** (the three lines).
2. **Map controls.** Search, zoom in and out, and other map tools.
3. **Position panel.** Your callsign, position, altitude and speed, and the broadcast icon that shows whether you're sharing (see [Sharing your position](#sharing-your-position)). Tap your callsign to jump back to where you are.

Tap the three lines in the top bar to open the **main menu**. It has everything else: **Features**, **Overlays**, **Contacts**, **BaseMaps**, **Data Sync**, **Data Package**, **Channels** and **Settings**.

![The main menu](../assets/images/app/tak-nz-app-menu.webp){ width="300" }

!!! note "About the screenshots"
    The screenshots on this page show the app's screens in a phone browser, which look the same as the app. The Pause sharing control only appears in the installed app.

The tasks you do most often are the same as in [CloudTAK](cloudtak.md): channels, drawing tools, markers, chat, Data Sync and Data Packages. The [Using TAK](../using-tak/index.md) guides walk through [markers](../using-tak/markers.md), [lines and shapes](../using-tak/shapes.md) and [messages](../using-tak/geochat.md), and the CloudTAK page describes each tool.

!!! tip "Channels"
    **Channels** decides who you can see and what you receive. Turn on your region and your organisation first. See [Channel Structure](../concepts/channels.md).

    ![The Channels screen](../assets/images/app/tak-nz-app-channels.webp){ width="300" }

## Sharing your position

While you are signed in, the app shares your position with the people on your channels. When the app is in the background or the screen is off, it keeps sending your position, so your team still sees where you are. Your phone shows its own location indicator while this is happening.

To stop sharing, tap the **broadcast icon** in the bottom panel and confirm **Pause sharing**. While paused, your phone:

- stops sharing your location
- disconnects from the TAK Server
- doesn't receive alerts or notifications

You stay paused, even after the app restarts, until you tap the icon again to resume.

| Broadcast icon | Meaning |
|---|---|
| Green | Sharing your position |
| Amber, with a line through it | Paused |
| Blue | Standing by: another signed-in device of yours is sharing |

## Saving mobile data

**Data saver** is for slow, metered or satellite connections. It turns on by itself when your phone reports one of these, and a **Data saver** chip appears on the map. You can change it under **Settings > Data Use**.

![The Data Use settings screen](../assets/images/app/tak-nz-app-data-use.webp){ width="300" }

While Data saver is on:

- your position is sent no more often than every 30 seconds
- large downloads, such as icons and offline maps, wait until the saver is off. The app asks first, with the size, if you start one yourself
- photos taken with Quick Pic are sent smaller, unless you choose full size

## Offline maps

![The Offline Maps screen listing North Island, South Island and Chatham Islands downloads](../assets/images/app/tak-nz-app-offline-maps.webp){ width="300" align=right }

Download map areas to your phone before you head out of coverage. Open **BaseMaps**, then **Offline Maps**. Choose the basemap at the top of the screen. For the vector LINZ topographic map you can download by island: North Island (about 1.4 GB), South Island (about 1.5 GB) and the Chatham Islands (a few MB). The regions listed underneath show which parts of the country each download covers. Download on Wi-Fi, because the files are large. The **Download on Wi-Fi only** switch is on by default.

Only the areas you've downloaded work offline. Outside them, the basemap is blank when you have no connection. The **Offline maps only** setting (Off, On mobile data, or Always) makes the basemap use no mobile data at all.

!!! note "Photos and files"
    Photos from Quick Pic and files you add to a Data Sync are kept on your phone and sent in the background. If you lose signal they go when you're back in coverage.

## When to use ATAK instead

The TAK.NZ app covers the day-to-day tools. Use [ATAK](atak.md) on Android if you need something it doesn't offer, for example:

- ATAK plugins
- the full ATAK toolset, such as CASEVAC, Bloodhound navigation, elevation and viewshed tools
- features your agency's own workflows already depend on

ATAK and the TAK.NZ app can be used on the same TAK.NZ server together. Everyone sees the same map.

## If your phone is lost or stolen

Open **My Devices** in [Team Manager](https://team.tak.nz/) from another device and use **I lost my phone**. It signs you out everywhere, so whoever has your phone can't use your account. Your team admin can do the same for you. See [Account Management](../getting-started/account-management.md).

## Next steps

- [Using TAK](../using-tak/index.md): place a marker, draw shapes, send a message

- [CloudTAK](cloudtak.md): the tools and menus in detail
- [Data Sync & Missions](../data-sync/index.md): share map items with your team
- [Channel Structure](../concepts/channels.md): who you can see

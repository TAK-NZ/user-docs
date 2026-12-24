---
description: How CAP-NZ alerts from MetService, GeoNet and Emergency Mobile Alert appear on the TAK.NZ map, and how to read an alert.
---

# CAP-NZ (Weather and emergency alerts)

The CAP-NZ feed puts official New Zealand public alerts on your TAK.NZ map. CAP-NZ is New Zealand's version of the Common Alerting Protocol (CAP), the international format that alerting authorities use to publish warnings and watches.

## Where alerts come from

| Alerting authority | Alerts |
|---|---|
| MetService | Severe weather watches and warnings |
| GNS Science (GeoNet) | Earthquakes |
| Emergency Mobile Alert, from NEMA, CDEM Groups, the Ministry of Health, NZ Police, the Ministry for Primary Industries and Fire and Emergency New Zealand | Public warnings sent to phones |

## What you'll see

Each alert appears as a shaded area on the map, drawn over the places the alert applies to, with an icon at its centre that shows the type of event. The colour comes from the publisher. If the publisher doesn't give one, it follows the severity:

| Severity | Colour |
|---|---|
| Minor | Yellow |
| Moderate | Orange |
| Severe | Red |
| Extreme | Dark red |

Only current alerts are shown. When the publisher updates or cancels an alert, the newer message replaces it. An alert leaves the map when it expires.

## Read an alert

![A Heavy Rain Watch from MetService, open in the TAK.NZ app](../assets/images/feeds/cap-alert.webp){ width="300" align=right }

Tap the icon or the shaded area to open the alert. In the TAK.NZ app and CloudTAK it opens on an **Alert** tab:

- **Publisher.** Who issued the alert, such as the Meteorological Service of New Zealand.
- **Headline.** The event, its type, its severity (for example **Minor**), whether it is new, and for a watch the chance that it will be upgraded to a warning.
- **Timeline.** When the alert was issued, when it starts and when it ends, with a marker for now. A banner above it says how long until it starts or ends.
- **Next update.** When the publisher expects to issue the next update. The publisher doesn't promise it.
- **What to do.** The action the publisher recommends.
- **What is happening.** A description of the event.
- **Where.** The areas the alert covers.
- **How serious.** The urgency, severity, certainty and response type, as the publisher sets them.

The **Details** tab has the usual location and remarks for the alert. The bar at the bottom of the panel shows when the alert was last updated and when it goes stale.

!!! note "In ATAK and other apps"
    ATAK and other TAK apps don't have the **Alert** tab. They show the alert's text in the **Remarks** field instead.

## How the signature check works

MetService signs its alerts. TAK.NZ checks each signature and notes the result in the alert's remarks. The check never hides an alert. MetService treats the signature as a courtesy, and an alert whose signature doesn't match may still be a warning that someone needs.

## Why this matters

During a storm, flood or earthquake response, official alerts show on the same map as your teams. You can see which crews and assets are inside a warning area, and whether a watch is likely to become a warning, without switching to a separate website. Combine it with the [Avalanche risk](avalanche.md) feed in the mountains, or with [ADS-B](adsb.md) and [AIS](ais.md) for aircraft and vessels.

## Enabling the feed

Your TAK.NZ administrator turns the feed on for your deployment. It usually has its own channel or overlay. If you expect alerts and don't see any, check that the channel is on and ask your administrator to confirm the feed is enabled for your access. When no alert is current, the map shows nothing for this feed.

## Related

- [Avalanche risk](avalanche.md): forecasts for the backcountry regions
- [Colour Coding](../concepts/colour-coding.md): how people and teams are coloured on the map

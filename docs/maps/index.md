# Maps

![Maps icon](../assets/images/app-icons/maps.png){: .tak-app-icon }

The map is the core of the Common Operating Picture (COP) — everything else in TAK.NZ (positions, channels, Missions, feeds) is displayed on top of it. TAK.NZ clients let you choose what the map itself looks like and what reference data it shows underneath your team's positions and markers.

## Basemaps and imagery

Every TAK.NZ client ships with a choice of basemap layers, typically including:

- **Street/topographic maps**: good general-purpose reference, showing roads, contours, and place names
- **Satellite imagery**: useful for identifying terrain features, vegetation, and structures not shown on a standard map
- **Hybrid views**: imagery with road and label overlays combined

You can switch basemaps at any time from the map layers menu in your client. Which basemaps are available, and how far you can zoom in, depends on your client and your internet connectivity at the time.

### Raster and vector maps

Basemaps come in two kinds:

- **Raster maps** are pictures. Your client downloads ready-made image tiles, so what you see is exactly what the map's publisher drew.
- **Vector maps** are data. Your client draws the map itself from roads, buildings, water and labels, so lines and text stay sharp at any zoom, and the downloads are typically smaller. The LINZ Topographic and Topolite maps and the AWS Standard and Monochrome maps below are vector maps.

### Available maps

The table below shows the basemaps currently available on TAK.NZ, with an example tile of the same Wellington location so you can compare styles at a glance. The number is the order they appear in your client's basemap list.

<table class="tak-maps-table" markdown="1">
| # | Map | Description | Example |
|---|---|---|---|
| 01 | LINZ Topographic (Vector) | LINZ's full-colour New Zealand topographic map, drawn on your device from vector data. It has contours, terrain shading, roads, and place names. | ![LINZ Topographic (Vector) example tile](../assets/images/maps/01-linz-topographic-vector.png) |
| 02 | LINZ Topolite (Vector) | The same topographic data in a lighter, muted colour palette, so overlays and markers stand out more clearly on top. | ![LINZ Topolite (Vector) example tile](../assets/images/maps/02-linz-topolite-vector.png) |
| 03 | LINZ Topo Gridless | The traditional full-colour topographic style as a raster map, without a reference grid. | ![LINZ Topo Gridless example tile](../assets/images/maps/03-linz-topo-gridless.png) |
| 04 | LINZ Aerial Imagery | Real aerial photography of New Zealand rather than a drawn map. | ![LINZ Aerial Imagery example tile](../assets/images/maps/04-linz-aerial-imagery.png) |
| 05 | LINZ Nautical Charts | Maritime chart styling with water depth soundings, navigation hazards, and harbour detail. | ![LINZ Nautical Charts example tile](../assets/images/maps/05-linz-nautical-charts.png) |
| 21 | AWS Standard (Dark) | A worldwide street map from Amazon Location in a dark palette. It is easy on the eyes at night and makes bright markers stand out. | ![AWS Standard (Dark) example tile](../assets/images/maps/21-aws-standard-dark.png) |
| 22 | AWS Standard (Light) | The same worldwide street map in a light palette, with roads, buildings, parks, and points of interest. | ![AWS Standard (Light) example tile](../assets/images/maps/22-aws-standard-light.png) |
| 23 | AWS Monochrome (Dark) | A grey-only version of the AWS map in a dark palette. It has little colour of its own, so coloured data layers, tracks, and markers are easy to read on top. | ![AWS Monochrome (Dark) example tile](../assets/images/maps/23-aws-monochrome-dark.png) |
| 24 | AWS Monochrome (Light) | The grey-only AWS map in a light palette, for the same purpose. | ![AWS Monochrome (Light) example tile](../assets/images/maps/24-aws-monochrome-light.png) |
| 25 | AWS Satellite | Satellite imagery from Amazon Location, covering the world. | ![AWS Satellite example tile](../assets/images/maps/25-aws-satellite.png) |
| 31 | ArcGIS World Topo Map | Esri's general-purpose colour topographic basemap, showing terrain, roads, and labels worldwide. | ![ArcGIS World Topo Map example tile](../assets/images/maps/31-arcgis-world-topo-map.png) |
| 32 | ArcGIS World Street Map | Esri's street-level basemap, emphasising roads, transport, and points of interest. | ![ArcGIS World Street Map example tile](../assets/images/maps/32-arcgis-world-street-map.png) |
| 33 | ArcGIS World Imagery | Esri's satellite and aerial imagery basemap, covering areas outside New Zealand where LINZ imagery isn't available. | ![ArcGIS World Imagery example tile](../assets/images/maps/33-arcgis-world-imagery.png) |
</table>

!!! tip "Which one should I use?"
    For work in New Zealand, start with **LINZ Topographic (Vector)**. Switch to **LINZ Aerial Imagery** to see what's on the ground, **LINZ Nautical Charts** for the coast and harbours, and an **AWS Monochrome** map when you have many coloured overlays and want them to stand out. The AWS and ArcGIS maps also cover places outside New Zealand.

!!! note "Attribution"
    LINZ maps are © LINZ, licensed CC BY 4.0. AWS maps are © AWS and HERE. Each map's attribution is shown in the corner of the map while it is in use.

## Overlays and layers

On top of the basemap, TAK.NZ can display additional overlay layers, such as:

- Hazard zones, boundaries, and area markers drawn by your team
- Weather radar or other environmental data, where configured
- External feeds like [ADS-B (Aircraft)](../feeds/adsb.md) and [AIS (Vessels)](../feeds/ais.md)
- Live traffic from Amazon Location, drawn along the roads of the map beneath it, in light and dark versions
- Content shared through [Missions](../data-sync/index.md) or imported [Data Packages](../data-packages/index.md)

Overlays can be toggled on and off independently, so you can keep the map focused on what's relevant to the task at hand rather than showing everything at once.

## Offline maps

<!-- video: offline-maps -->

Field operations don't always have reliable connectivity. Most TAK.NZ clients let you pre-download map tiles for a specific area and zoom range before you deploy, so the basemap keeps working even without a data connection. Positions, GeoChat messages, and Mission updates will still queue and sync once connectivity returns, but the basemap itself needs to already be cached locally to keep displaying while offline.

![The Offline Maps screen in the TAK.NZ app, listing North Island, South Island and Chatham Islands downloads](../assets/images/app/tak-nz-app-offline-maps.webp){ width="300" align=right }

The [TAK.NZ app](../clients/tak-nz-app.md#offline-maps) can download the vector LINZ topographic map for the North Island, the South Island and the Chatham Islands. Once downloaded, the map works with no connection. The **Offline maps only** setting makes the app use the downloaded map instead of mobile data.

Check your specific client's guide — [TAK.NZ app](../clients/tak-nz-app.md#offline-maps), [CloudTAK](../clients/cloudtak.md), [ATAK](../clients/atak.md), or [TAK Aware](../clients/takaware.md) — for how to download offline map data ahead of a deployment.

## Why this matters for public safety

A shared, accurate basemap is what makes the Common Operating Picture actually common — everyone needs to be looking at the same ground truth, whether that's the shape of a fire boundary, the layout of roads into a search area, or the terrain around a rescue site. Being able to work from cached maps when there's no signal means the map keeps working exactly when it matters most: in the field, away from cell coverage.

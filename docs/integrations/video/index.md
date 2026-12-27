# Video

You can send live video from a drone, camera or encoder to TAK.NZ and share it with the other users on your channel.

## What viewers get

Everyone on the channel can watch the stream. If the video also carries position data, [CloudTAK](../../clients/cloudtak.md) can tie the picture to the map.

![CloudTAK's video window over the map, with numbered call-outs on the four toolbar buttons, a marker drawn over the video, the outline of the camera's view on the map, and the drone](../../assets/images/integrations/cloudtak-video-window.webp)

In the screenshot: **(1)** Show markers, **(2)** Align markers, **(3)** Show on map, **(4)** Push to Video Wall, **(5)** a map marker drawn over the video with its icon and callsign, **(6)** the white outline on the map that shows the ground the camera is looking at, and **(7)** the camera itself, here a drone. The screenshot uses a simulated feed, not a real aircraft.

| Feature in CloudTAK | What it does | Needs position data |
|---|---|---|
| Video window | Watch the live stream | No |
| **Show on map** | Draws the live picture on the map, over the ground the camera is looking at | Yes |
| **Show markers** | Draws your map markers, with their icons and callsigns, over the video | Yes |
| **Align markers** | Lets you drag the markers into place if they are slightly off | Yes |
| Video Wall | Several streams side by side in one browser tab, each with its own **Show markers** button | Only for markers |

The **Video Wall** needs the CloudTAK map open in the same browser to show markers.

!!! note "Markers are an estimate"
    Markers are placed using what the aircraft reports about its own position and camera. Expect them to be somewhat off, more so on steep hillsides. Do not treat a marker on the video as an exact location.

### Show on map

**Show on map** moves the video out of its window and draws it over the ground the camera is looking at.

![A live video picture drawn over the map of Wellington CBD and harbour, with a control bar at the bottom of the map](../../assets/images/integrations/cloudtak-video-on-map.webp)

In the screenshot: **(1)** the live picture, placed on the map, and **(2)** the control bar at the bottom of the map. The bar has:

- a slider that sets how see-through the video is
- a **Follow** switch, which keeps the map centred on the picture as the camera moves. Dragging the map turns **Follow** off.
- **Back to window**, which puts the video back in its window
- **Stop**, which closes the video

## What your source needs

In short:

- It can send over an **encrypted** protocol: SRT, RTSPS or RTMPS.
- It sends **H.264 video without B-frames**.
- For the map features, it also sends **MISB 0601 KLV** position data, over SRT or RTSPS.

## Set it up

1. [Connect a source](connect.md): create a video lease and point your device at it.
2. [Video format](format.md): the encoder settings to use.
3. [Position data (KLV)](position-data.md): what a source must send for the map features.

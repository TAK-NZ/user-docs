# Position data (KLV)

For **Show on map** and **Show markers**, the video stream must carry the position of the aircraft and of its camera, as **KLV metadata** following the MISB 0601 standard (the UAS Datalink Local Set). This page is for drone operators checking a device, and for people building or configuring encoders.

## How to send it

The telemetry travels inside the video stream, as a data track next to the picture.

| Protocol and packaging | Supported |
|---|---|
| RTSPS with its own KLV track (`smpte336m/90000`) | Yes |
| SRT or RTSPS carrying MPEG-TS with **asynchronous** KLV (stream type `0x06`, registered as `KLVA`) | Yes |
| MPEG-TS with **synchronous** KLV (stream type `0x15`) | Not reliably, see below |
| RTMPS | No |

!!! warning "Use asynchronous KLV"
    In our tests, the media server dropped synchronous KLV unless the sequence number in every packet was zero. If your encoder offers a choice, pick asynchronous. If the picture plays but no position data arrives from a source set to synchronous, this is the likely reason.

Send a packet at least once a second. Markers move more smoothly the more often you send one, up to once per video frame.

## What a packet must contain

Every packet must use the MISB 0601 key and end with its checksum (tag 1). CloudTAK ignores a packet without a valid checksum.

| Tag | Name | Needed |
|---|---|---|
| 1 | Checksum | Always |
| 13, 14 | Sensor Latitude, Longitude | Always |
| 23, 24 | Frame Center Latitude, Longitude | Always |
| 16 | Sensor Horizontal Field of View | Always |
| 15 | Sensor True Altitude (above mean sea level) | For the outline on the map |
| 21 | Slant Range (camera to frame center) | Recommended, places markers most accurately |
| 25 | Frame Center Elevation | Recommended |

Markers need tag 21 or tag 15. Send all of the tags in this table if your equipment has them.

### Optional tags

| Tag | Name | Used for |
|---|---|---|
| 5 | Platform Heading Angle | Placing markers when the camera looks straight down |
| 18 | Sensor Relative Azimuth Angle | As above |
| 17 | Sensor Vertical Field of View | Otherwise worked out from the shape of the picture |
| 26–33 | Offset corner points | The outline on the map, exactly as the sensor reports it |
| 82–89 | Full corner points | As above, more precisely |
| 10 | Platform Designation | Identifying the source |

MISB 0601 requires further items, such as the time stamp (tag 2) and the version number (tag 65). CloudTAK does not depend on them, but other software may.

## Limits

- CloudTAK assumes the camera's horizon is level. A camera which rolls will place markers less accurately.
- Markers are placed on the ground. Hillsides and tall buildings shift them.
- Video from **TAK ICU** on a phone is not drawn on the map, because it does not report where the camera is pointing.

## Check a source

Start the stream and play it in CloudTAK. When usable telemetry arrives, the video window shows the **Show markers** button, and the camera's footprint appears on the map. If neither does:

1. Check the protocol. RTMPS carries no telemetry.
2. Check the video has no [B-frames](format.md).
3. Check the telemetry is asynchronous KLV.
4. Check the tags marked **Always** and tag 15 or 21 are present.

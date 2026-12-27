# Video format

## Recommended settings

| Setting | Use |
|---|---|
| Video codec | **H.264**, baseline or main profile |
| B-frames | **Off** |
| Keyframe interval | **1 second** (2 seconds at most) |
| Audio | **Opus**, or no audio |

Pick a resolution and bitrate that your uplink can sustain. A smooth 720p stream is more useful than a 1080p stream which stalls.

## Why these settings

CloudTAK plays a stream in one of two ways. **Low-delay playback** (WebRTC) is what you normally see, and it is the only way position data reaches the viewer. **Backup playback** (HLS) has more delay and carries picture and sound only.

| What the source sends | Low-delay playback | Backup playback |
|---|---|---|
| H.264 without B-frames | Plays | Plays |
| H.264 with B-frames | Does not play | Plays |
| H.265 (HEVC) | Depends on the viewer's browser and device | Depends on the viewer's browser and device |
| Opus audio (over SRT or RTSPS) | Plays | Plays |
| AAC audio | Silent | Plays |

So a stream with B-frames loses **Show on map** and **Show markers**, even if it carries position data.

### Keyframe interval

A viewer who joins sees nothing until the next keyframe arrives. In our tests:

| Keyframe interval | Time until the picture appeared |
|---|---|
| 1 second | About 0.4 to 1 second |
| 4 seconds | Up to 2.5 seconds |
| 10 seconds | Up to 7 seconds or more |

!!! note
    These results are from our own tests with generated video, played in the Chromium browser. We have not yet tested particular drones or cameras.

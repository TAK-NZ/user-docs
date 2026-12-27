# Connect a source

A **video lease** is your own stream address on the TAK.NZ media server. You create it in CloudTAK, then enter the address into your drone app, camera or encoder.

## Create a video lease

1. In [CloudTAK](https://map.tak.nz/), open the menu and choose **Videos**.
2. Select the **Get Lease** button (the plus sign).
3. Choose **Hosted Stream URL** if your device will send video to TAK.NZ. Choose **External Stream URL** if the video is already on another server and TAK.NZ should fetch it.
4. Fill in the form:

    | Field | What to enter |
    |---|---|
    | **Name** | A name your team will recognise |
    | **Duration** | How long the lease stays active. You can renew it later without the address changing |
    | **Source Type** | What the camera is on, for example a UAS rotorcraft or a vehicle. CloudTAK shows the matching icon |
    | **Read/Write Security** | Turn this on. It creates separate usernames and passwords for publishing and watching |
    | **Shared Lease** | Turn this on if others on your channel need to manage the lease |

5. Save the lease.

## Copy the publishing address

Open the lease. Under **Video Streaming Protocols**, select the **publish** (pencil) option, then copy the address for the protocol you want to use. With Read/Write Security on, the same screen shows the write username and password.

!!! warning
    Treat a publishing address and its password like any other password. Anyone who has them can send video into your stream.

## Choose a protocol

Only encrypted protocols are supported.

| Protocol | Port | Position data (KLV) | Notes |
|---|---|---|---|
| **SRT** | 8890 (UDP) | Yes | Copes well with mobile networks. The address includes a passphrase, which your device must support |
| **RTSPS** | 8555 (TCP) | Yes | Common on cameras and encoders |
| **RTMPS** | 1936 (TCP) | No | Picture and sound only |

A device which can only send unencrypted RTSP or RTMP cannot stream to TAK.NZ directly.

## Check that it works

1. Start streaming from your device.
2. In CloudTAK, open **Videos** and play the stream.
3. If your source sends position data, the video window shows a **Show markers** button, and a footprint appears on the map where the camera is looking.

If there is a picture but no **Show markers** button, check [Position data (KLV)](position-data.md). If there is no picture, check [Video format](format.md).

# External connections

Connect your own system to TAK.NZ, such as dispatch software, a sensor gateway or another organisation's server. It can put information on the map and receive what others share.

!!! abstract "In short"
    1. In [CloudTAK](https://map.tak.nz/), create a connection of type **External Integration**.
    2. Download its certificate and truststore.
    3. Your system connects to `ops.tak.nz`, port `8089`, using **TLS 1.3**, and exchanges [Cursor on Target](../../concepts/index.md#cursor-on-target-cot) (CoT) messages.

```mermaid
flowchart LR
    A("Your system") <-->|"CoT over TLS 1.3"| B("TAK.NZ")
    B <--> C("Users on the<br>same channels")
```

## What your system needs

- An outbound TCP connection to `ops.tak.nz` on port `8089`.
- **TLS 1.3** with a client certificate. TAK.NZ refuses older TLS versions on this port.
- The ability to read PKCS#12 (`.p12`) files encrypted with AES-256, or to use PEM files you convert from them.
- The ability to send and read CoT messages, which are small XML documents.

## Create the connection

You need to be an agency administrator in CloudTAK.

1. In [CloudTAK](https://map.tak.nz/), open the menu and choose **Connections**, then **New Connection**.
2. Enter a **Name** and a **Description** that say which system this is.
3. Select **External Integration**, and check that **Connection Agency** shows your agency. It is filled in for you if you administer only one.
4. Under **Connection Authentication**, choose **Machine User Creation**.
5. Select the channels your system should use, and the access for each one:

    | Access | Your system can |
    |---|---|
    | **Read** | Receive from the channel |
    | **Write** | Send to the channel |
    | **Duplex** | Receive and send |

6. Select **Create Machine User**, then **Save Connection**.

The numbers in the screenshot match the steps above.

![The New Connection form with External Integration and Machine User Creation selected, and two channels with their access](../../assets/images/integrations/new-connection.webp){ width="680" .tak-shot-center }

Give the system only the channels and access it needs. Everyone on a channel sees what your system sends to it.

## Download the certificate files

On the connection's page:

1. Select **Download Certificate**, choose a password and save the file.
2. Select **Download Truststore**, choose a password and save the file.

The certificate identifies your system. The truststore lets your system check that it is talking to TAK.NZ.

!!! warning
    Anyone who has the certificate file and its password can send and receive on the connection's channels. Store them like any other secret. If they may have leaked, tell your administrator at once.

## Connect

| Setting | Value |
|---|---|
| Address | `ops.tak.nz` |
| Port | `8089` |
| Protocol | TLS 1.3 |
| Client certificate | The certificate file |
| Trusted certificates | The truststore file |

Many TAK integrations accept the two `.p12` files and their passwords directly. If yours needs PEM files, convert them with OpenSSL, replacing the file names with the ones you downloaded:

```bash
openssl pkcs12 -in connection-auth.p12 -out client.pem -nodes
openssl pkcs12 -in truststore.p12 -out truststore.pem -nokeys
```

`client.pem` holds your private key without a password, so restrict who can read it.

## Send and receive

This Python example needs no extra packages. It sends one position, then prints everything it receives from your channels. Put `client.pem` and `truststore.pem` in the same folder.

```python
import socket
import ssl
from datetime import datetime, timedelta, timezone

HOST, PORT = "ops.tak.nz", 8089


def stamp(moment):
    return moment.strftime("%Y-%m-%dT%H:%M:%S.%fZ")


def position(uid, callsign, lat, lon):
    now = datetime.now(timezone.utc)
    return (
        f'<event version="2.0" uid="{uid}" type="a-f-G" how="m-g" '
        f'time="{stamp(now)}" start="{stamp(now)}" '
        f'stale="{stamp(now + timedelta(minutes=10))}">'
        f'<point lat="{lat}" lon="{lon}" hae="9999999" ce="9999999" le="9999999"/>'
        f'<detail><contact callsign="{callsign}"/></detail></event>'
    ).encode()


context = ssl.create_default_context(cafile="truststore.pem")
context.minimum_version = ssl.TLSVersion.TLSv1_3
context.load_cert_chain("client.pem")

with socket.create_connection((HOST, PORT), timeout=30) as raw:
    with context.wrap_socket(raw, server_hostname=HOST) as tak:
        tak.sendall(position("example-org.sensor-1", "Sensor 1", -41.2889, 174.7772))
        tak.settimeout(None)
        buffer = b""
        while data := tak.recv(4096):
            buffer += data
            while b"</event>" in buffer:
                event, buffer = buffer.split(b"</event>", 1)
                print((event + b"</event>").decode(errors="replace"))
```

Messages arrive one after another on the same connection, so split them at `</event>` as the example does. Reconnect if the connection closes.

## The parts of a message

| Part | Meaning |
|---|---|
| `uid` | Identifies the object. Send the same `uid` again to move or update its marker. Start it with your organisation's name so that it is unique |
| `type` | What the object is. `a-f-G` is a friendly object on the ground |
| `how` | How the position was found. `m-g` means a machine took it from GPS |
| `time`, `start` | When the message was made, in UTC |
| `stale` | When the information goes out of date. Set it a little longer than your sending interval |
| `point` | Latitude and longitude in decimal degrees. `9999999` means height or accuracy is unknown |
| `callsign` | The name shown on the map |

## Keep it working

- **Renew the certificate every year.** It is valid for one year. To renew it, open the connection, select **Edit**, then **Regenerate Certificate**, save, and download the certificate again. Set yourself a reminder: your system cannot connect once the certificate has expired.
- **Allow a few minutes after creating a connection** before expecting everything on its channels to arrive.

## If something goes wrong

| What you see | What to check |
|---|---|
| The TLS handshake fails with a protocol version error | Your system must support TLS 1.3 |
| Certificate verification of the server fails | Use the truststore downloaded from the same connection, and connect to `ops.tak.nz` by name |
| The connection closes with a "certificate required" error | Your system is not sending the client certificate |
| Connected, but nothing arrives | Wait a few minutes after creating the connection, and check that it has **Read** or **Duplex** access to a channel |
| Others do not see your markers | Check **Write** or **Duplex** access, that `stale` is in the future, and that the user has the channel turned on |

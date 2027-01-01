# Choosing a Client

TAK.NZ works across several clients, all connected to the same TAK Server and showing the same Common Operating Picture. Most people only need one of the first two below.

!!! abstract "In short"
    Most people need the **TAK.NZ app** on a phone or **CloudTAK** in a browser. Both sign in with your TAK.NZ account. Use ATAK, TAK Aware or TAKX only when you need what they add.

```mermaid
flowchart TD
    S("What do you use?") -->|"Phone or tablet"| Q("Need ATAK plugins<br/>or the full toolset?")
    S -->|"Computer"| R("Command post or<br/>vehicle display?")
    Q -->|"No"| A1["TAK.NZ app"]
    Q -->|"Yes, Android"| A2["ATAK"]
    Q -->|"Yes, iPhone or iPad"| A3["TAK Aware"]
    R -->|"No"| B1["CloudTAK in a browser"]
    R -->|"Yes"| B2["TAKX"]
```

## Recommended: no enrolment needed

Both of these sign in with your TAK.NZ account. There is no certificate to enrol or renew.

| Client | Platform | Install required? | Best for |
|---|---|---|---|
| **[TAK.NZ app](../clients/tak-nz-app.md)** | iPhone, iPad and Android | Yes | Field use on a phone or tablet |
| **[CloudTAK](../clients/cloudtak.md)** | Any browser | No | Quick access, evaluators, desktop and dispatch use |

## Advanced clients: enrolment required

Use an advanced client when you need something the recommended clients don't have, such as ATAK plugins. Each one is enrolled with a certificate after you install it.

| Client | Platform | Best for |
|---|---|---|
| **[ATAK](../clients/atak.md)** | Android phone or tablet | The most features and plugins |
| **[TAK Aware](../clients/takaware.md)** | iPhone and iPad | People used to ATAK who work on Apple devices |
| **[TAKX](../clients/takx.md)** | Windows and Linux | Command posts and vehicle-mounted displays |

## If you're not sure

Start with **CloudTAK**. It needs no installation, runs in any modern browser, and shows the full Common Operating Picture. It's the fastest way to get a feel for the platform.

For the field, install the **TAK.NZ app** on your phone. It signs in with the same account, keeps sharing your position while the screen is off, and has a Data saver mode and offline maps. Move to ATAK only if you need what it adds.

## Enrolling an advanced client

The TAK.NZ app and CloudTAK skip this section. ATAK, TAK Aware and TAKX are enrolled the same way, self-service, through Team Manager's **Enrollment** page (`/enrollment`, also linked from your Dashboard's **Enroll Advanced Client** button). You see a summary of what will be enrolled (your TAK Server address, username, callsign, colour, role, and how many active devices you already have) before anything is created.

<figure class="tak-video" markdown="span">
  <video controls muted loop playsinline preload="metadata" poster="../../assets/videos/enrol-advanced-client.jpg" aria-label="Screen recording: open Team Manager, click Enroll Advanced Client, then Generate Enrollment Data to show the QR code">
    <source src="../../assets/videos/enrol-advanced-client.mp4" type="video/mp4">
  </video>
  <figcaption>Recording: creating an enrolment code in Team Manager (about 10 seconds, no sound). The data is made up.</figcaption>
</figure>

![The Enrollment page, showing the server, username, callsign, colour and role that will be enrolled](../assets/images/team-manager/enroll-review.webp)

In the screenshot: **(1)** a reminder that the TAK.NZ app and CloudTAK need no enrolment, **(2)** the details that will be enrolled, and **(3)** the button that creates the one-time code.

Click **Generate Enrollment Data** to create a one-time enrollment code, valid for **30 minutes**, shown on separate tabs:

=== "ATAK and TAK Aware"

    ATAK (Android) and TAK Aware (iOS) support **QR code enrolment**, which connects a device without typing a server address or credentials. If you're viewing the Enrollment page on the device itself, you'll see a direct "Enroll this device now" link instead. The QR code is only needed when you generate the enrolment on a *different* device, because you can't scan your own screen.

    ![The ATAK tab of the Enrollment page, with a QR code to scan from another device](../assets/images/team-manager/enroll-atak.webp)

=== "TAKX (manual)"

    **TAKX / Manual** (Windows and Linux) gives you everything to type in by hand: name, server address, port, username, and a password you can copy to your clipboard (it's never shown as plain text).

    ![The TAKX / Manual tab, listing the details to type into the client](../assets/images/team-manager/enroll-manual.webp)

Your enrolled device's certificate is valid for one year, and the client can no longer connect once it expires. Team Manager emails you as it gets close to expiring, and you generate a new one on the same page. Full steps for each client are on its own page:

- [ATAK enrolment](../clients/atak.md#enrolling-your-device)
- [TAK Aware enrolment](../clients/takaware.md#enrolling-your-device)
- [TAKX connection](../clients/takx.md#connecting-to-the-taknz-server)

## Next steps

Pick your client from the list above, or head to the [Clients overview](../clients/index.md) to compare them side by side before installing.

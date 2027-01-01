---
description: How to install TAKX on Windows or Linux and connect it to TAK.NZ by enrolling through Team Manager.
---

# TAKX (Windows and Linux)

![TAKX logo](../assets/images/clients/takx-logo.webp){ .tak-client-logo }

TAKX is the TAK client for Windows and Linux computers. It shows the map as a 3D globe with terrain and elevation analysis tools, which suits planning work and command posts, where a large screen and a keyboard and mouse are easier to use than a phone.

TAKX is an [advanced client](index.md#advanced-clients). If you only need to see the map from a computer, [CloudTAK](cloudtak.md) runs in any browser, signs in with your TAK.NZ account and needs no enrolment.

## What you need

- Windows 10 or Ubuntu Linux 20.04 LTS.
- A computer with OpenGL-capable graphics. TAKX recommends an i7 processor, 8 GB or more of memory and NVIDIA graphics.
- Administrator rights on the computer to install it.

## Installing TAKX

1. Download the TAKX installer for your system from [TAK.gov](https://tak.gov/products/takx-civ). Team Manager's **Downloads** page links to the same place.
2. Close other TAK applications, then run the installer and follow the prompts. The installer may offer to install GDAL, a map data library that TAKX needs. Accept it.
3. Start TAKX.

## Connecting to the TAK.NZ server

TAKX can't scan a QR code, so you type the connection details in. Connecting is still self-service through [Team Manager](../getting-started/index.md). You don't need to ask an administrator.

1. Log in to [Team Manager](https://team.tak.nz/) and open the **Enrollment** page (or click **Enroll Advanced Client** on your Dashboard).
2. Click **Generate Enrollment Data**, then open the **TAKX / Manual** tab. It shows the name, server address, port and username, and a password you can copy to your clipboard.
3. In TAKX, click **TAK Server** on the toolbar, then **Add**.
4. Enter the name, address and port from Team Manager, and set the protocol to **SSL**.
5. Under **Certificates & Credentials**, turn on **Use Authentication** and **Enroll for Client Certificates**, then enter the username and password from Team Manager.
6. Click **OK**. TAKX enrols, receives its certificate and connects.
7. In **Settings > My Preferences**, check that your callsign is the one Team Manager assigned you. You can add to the end of it, but leave the assigned part unchanged.

![The TAKX / Manual tab of Team Manager's Enrollment page, listing the details to type into TAKX](../assets/images/team-manager/enroll-manual.webp)

Once connected, your position reports to the TAK Server (subject to your active channels) and you see other users and map data.

!!! note
    Your enrollment code and password are valid for 30 minutes.

## Renewing your certificate

Your device's certificate is valid for one year. Team Manager emails you as it gets close to expiring. Once it expires, TAKX can no longer connect to TAK.NZ.

To renew, before or after the certificate expires, generate new enrollment data on the Enrollment page and [connect to the server](#connecting-to-the-taknz-server) again with the new password.

## Adding the CIMS roles

TAKX doesn't receive the [CIMS roles](../concepts/colour-coding.md#cims-roles) from the server, so you import them once from a file.

1. Download [cims-roles-takx.json](../assets/downloads/cims-roles-takx.json){ download="cims-roles-takx.json" }.
2. In TAKX, open **Settings > My Preferences** and click **Role**.
3. Click **Import Roles** and choose the file you downloaded.
4. Pick your role in the **CIMS** set and confirm.

Import the file again if TAK.NZ publishes a new version: it replaces the old one. After you restart TAKX, check that your role is still the one you picked.

## What TAKX can do

TAKX shows the same Common Operating Picture as every other client. Other users appear as colour-coded markers (see [Colour Coding](../concepts/colour-coding.md)), and your channels work the same way (see [Channel Structure](../concepts/channels.md)). From the toolbar you can:

- drop markers with **Point Dropper** and draw shapes and routes
- chat with people and groups from **Contacts**
- join and sync Missions from **Data Sync** (see [Data Sync & Missions](../data-sync/index.md)), and send and receive **Data Packages**
- load map layers and elevation data, and use the elevation and viewshed tools

TAKX also supports plugins. If you change your active channels on ATAK, TAKX follows the change, and the other way round.

## Learning more

TAKX has a large feature set. For the full picture, download the official manual:

- :material-file-pdf-box: [TAKX User Manual (PDF)](../assets/downloads/takx-user-manual-5.9.0.pdf): the complete TAKX manual, from installation to every tool
- :material-open-in-new: [TAKX on TAK.gov](https://tak.gov/products/takx-civ): the latest TAKX release and manual, published by the TAK Product Center

## Next steps

- [Data Sync & Missions](../data-sync/index.md): sharing map items with your team
- [Clients Overview](index.md): compare TAKX with the other clients

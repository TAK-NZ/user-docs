# Account Management

TAK.NZ's account portal is **TAK Team Manager**, at [https://team.tak.nz/](https://team.tak.nz/). This is where you manage your TAK.NZ identity day-to-day: your profile, your team, your device enrolments, and (depending on your role) your team's members and channels. It works the same way in a mobile browser as on desktop, so you can manage your account from your phone or tablet without needing a computer.

Behind the scenes, Team Manager talks to **Authentik**, TAK.NZ's identity provider, which handles the actual sign-in and a small number of security settings (passwords, passkeys, and other MFA devices) directly. You'll only need to visit Authentik itself for those — everything else, including your username, display name, TAK callsign, and channel membership, is managed in Team Manager.

## Logging in

1. Go to [https://team.tak.nz/](https://team.tak.nz/).
2. Clicking log in redirects you to Authentik to sign in with your password and your passkey, authenticator app or a recovery code.
3. You're brought back to your Team Manager **Dashboard** automatically. A sign-in lasts up to 16 hours, then you sign in again.

To log out, use the menu in Team Manager's top navigation bar. This also ends your Authentik session, not just your session in Team Manager itself.

## Setting up a passkey (recommended)

Remembering a password and keeping it in sync across devices is a hassle. TAK.NZ supports **passkeys** via Authentik's built-in WebAuthn support — a modern sign-in method tied to your device's fingerprint, Face ID, PIN, or a hardware security key, instead of a typed password.

To add a passkey:

1. Go to [https://account.tak.nz/](https://account.tak.nz/) — this is Authentik itself, separate from the Team Manager portal.
2. Log in, then click the **gear icon** in the top-right corner to open your user settings.
3. Go to the **Credentials** tab.
4. Under **MFA Devices**, click **Enroll** and choose **Passkey**. The same menu offers **Authenticator app** and **Recovery codes**.
5. Follow your browser or device's prompt to create the passkey (fingerprint, Face ID, PIN, or security key), then give the device a recognisable name (e.g. "Work laptop" or "Personal phone").

![The Credentials tab in Authentik, with the Enroll menu open and a passkey in the MFA Devices list](../assets/images/team-manager/authentik-mfa-devices.webp)

Repeat this for each device you use to log in. Once a passkey is set up, you can use it to sign in on that device instead of typing your password.

!!! note
    Authentik also supports TOTP (authenticator app) and static recovery tokens as additional MFA options under the same **Credentials** tab, alongside WebAuthn passkeys. The same page is also where you can change your password directly, and where the **Sessions** tab lets you view and sign out other devices currently logged in.

Passkeys apply to signing in to Team Manager, CloudTAK and the TAK.NZ app through Authentik. The advanced clients (ATAK, TAK Aware, TAKX) don't use your Authentik password at all. They connect using enrolment credentials generated per device in Team Manager, covered below.

## Your Dashboard

After logging in to Team Manager, your Dashboard shows:

![The Team Manager Dashboard: TAK profile, devices and channels](../assets/images/team-manager/dashboard.webp)

In the screenshot: **(1)** the menu for Downloads, Enrollment, Orgs & Teams, Tasks and Statistics, **(2)** your TAK profile, **(3)** the button to enrol an advanced client, **(4)** your devices and their certificates.

The screenshots in this guide use made-up names and data.

- **TAK Profile**: your callsign, your TAK role, your team's colour/function, your organisation, and your team (with a lock icon if your team is private). If you don't currently belong to a team, this reads literally "None" rather than being blank.
- **Get connected**: shown while you have no enrolled devices. It has buttons for the TAK.NZ app and CloudTAK, and a link to the advanced clients.
- **My Devices**: every TAK client you've connected with, with its name, type, when it was last seen, and its status. Devices connected now come first. From here you can enrol an advanced client or revoke a device you no longer use.
- **My Channels**: a searchable, expandable folder tree of every TAK channel you have access to, each one marked Read, Write, or Read-Write.
- **Pending Tasks**: if you're a team admin and there are requests waiting for review, a banner links you straight to the Tasks page.

## Enrolling a device

The TAK.NZ app and CloudTAK sign in with your TAK.NZ account and need no enrolment.

To connect ATAK, TAK Aware or TAKX, click **Enroll Advanced Client** on your Dashboard (or go to the Downloads and Enrollment pages directly). See [Choosing a Client](choosing-a-client.md) for the full walkthrough, including QR code enrolment.

## Login sessions and lost phones

Under your CloudTAK row in **My Devices**, **Login sessions** lists every app and browser your TAK.NZ account is signed in to in CloudTAK. Each one shows what it is (Android app, iOS app, web browser), when it signed in, and whether it's connected now. Click the bin on a session to sign that app or browser out. Your account and your other sessions aren't affected.

If you lose your phone, use **I lost my phone** in the My Devices toolbar. It signs you out everywhere, on all your devices including the one you're using, so whoever has the phone can't use your account. It can also revoke the certificate of an ATAK or TAK Aware device (a revoked certificate can't be restored, and that device has to enrol again). You confirm by typing your own username. When it finishes, you sign in again with your passkey.

!!! warning
    If your only passkey is on the lost phone, you won't be able to sign back in. Ask a team admin to reset your MFA. They can also use **Lost device** on you from their Devices list.

## Overseas deployments

If you or your organisation are on an overseas deployment, the **Deployments** page shows your channels and lets you ask to join others your organisation is on. See [Overseas Deployments](overseas-deployments.md).

## Joint channels

If you have been added to a channel shared with other organisations, the **Joint Channels** page lists it and shows how long you have it. See [Joint Channels](joint-channels.md).

## Team admin functions

If you're a team admin — either promoted by another admin, or an admin of a team above yours in the hierarchy — you'll see additional pages and actions in Team Manager for managing your team's members, sub-teams, devices, and channels, and for reviewing access requests. See [Team Administration](team-administration.md) for the full guide.

## Need help?

If you're locked out, can't find an expected channel, or aren't sure who your administrator is, reach out through your agency's usual TAK.NZ point of contact, or ask **RELAY** in GeoChat once you have a client set up — see [RELAY Assistant](../reference/relay.md).

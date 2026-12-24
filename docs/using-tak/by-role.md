---
description: Where to start in TAK.NZ for your job. Short guides for field responders, team leaders, incident management teams, emergency operations centres, team admins and foreign partners.
---

# Usage by role

TAK.NZ is the same map for everyone, but different jobs use different parts of it. Find your job below. Where it helps, the sections use the terms of the New Zealand Coordinated Incident Management System ([CIMS](https://www.civildefence.govt.nz/strategy-capability/cims)). Each section says which client to use, which channels to turn on, what to do first, and one mistake to avoid. It links to the full guides instead of repeating them.

!!! abstract "In short"
    Field responders use the TAK.NZ app. Command posts and coordination centres use CloudTAK or TAKX on a large screen. Everyone turns on only the [channels](../concepts/channels.md) they need.

| If you are... | Usually use | Start here |
|---|---|---|
| :material-run-fast: A field responder | TAK.NZ app | [Field responder](#field-responder) |
| :material-account-star: A team leader | TAK.NZ app, plus CloudTAK or ATAK if you need it | [Team leader](#team-leader) |
| :material-account-group: In an incident management team | CloudTAK or TAKX | [Incident management team](#incident-management-team) |
| :material-office-building: In a coordination centre (EOC, ECC or NCC) | CloudTAK or TAKX | [Coordination centre](#coordination-centre-eoc-ecc-and-ncc) |
| :material-account-cog: A team or organisation admin | Team Manager in a browser | [Team admin](#team-admin) |
| :material-handshake: A partner from overseas, or a liaison | TAK.NZ app or CloudTAK | [Liaison and foreign partners](#liaison-and-foreign-partners) |

## :material-run-fast: Field responder

You are out in the field and want your team to see where you are, and to see theirs.

- **Client:** the [TAK.NZ app](../clients/tak-nz-app.md). It keeps sharing your position with the screen off, has a Data saver mode for poor signal, and stores maps for offline use.
- **Channels:** your region's Response channel (if your agency is an Emergency Service), your region's Coordination channel, and your own organisation's channel.
- **First things to do:**
    1. Follow [Your first 10 minutes](../getting-started/first-10-minutes.md).
    2. [Download offline maps](../clients/tak-nz-app.md#offline-maps) for the area you will work in.
    3. [Place a marker](markers.md) for anything the team needs to find, such as a hazard or a staging area.
    4. [Send a message](geochat.md) instead of a long radio call when the detail is a place or a name.
- **Watch out for:** a paused position. If you pause sharing, you disconnect from the server and stop receiving alerts. Check the broadcast icon is green before you leave the vehicle.

## :material-account-star: Team leader

You lead a crew and need to keep it organised and in step with the wider response.

- **Client:** the TAK.NZ app in the field. Add [CloudTAK](../clients/cloudtak.md) on a tablet or laptop if you want a bigger screen, or [ATAK](../clients/atak.md) if your agency depends on its plugins.
- **Channels:** the same as a field responder. Also turn on any channel your agency uses for the incident.
- **First things to do:**
    1. Ask your [team admin](#team-admin) that your TAK role is **Team Lead**, so your dot shows **TL**. See [Colour Coding](../concepts/colour-coding.md#roles-the-other-half-of-your-map-symbol).
    2. [Draw the search area, route or exclusion zone](shapes.md) and share it with your crew.
    3. Ask the person in charge at the Incident Control Point (ICP) which [Data Sync](../data-sync/index.md) the incident is using, and join it. If there isn't one, create a Data Sync for the task. Everyone who joins sees the same markers, shapes and photos, and offline changes sync when they are back in coverage.
    4. Use a [Data Package](../data-packages/index.md) to hand a fixed set of files to someone who is not on the team.
- **Watch out for:** the default role of a Data Sync. Set it to **Read-Only** when people only need to see the content, and **Subscriber** when they should add to it. See [Using Missions](../data-sync/using-missions.md).

## :material-account-group: Incident management team

You work in the incident management team (IMT), under the Controller, in one of the CIMS functions. You need the whole picture more than your own position.

- **Client:** [CloudTAK](../clients/cloudtak.md) in a browser on a large screen, or [TAKX](../clients/takx.md) at a command post. TAKX adds a 3D globe with terrain and elevation tools, which helps with planning.
- **Channels:** the Response channel for the incident's region and, if the incident has been declared a disaster, the matching Coordination channel. Turn off channels from other regions so the map stays readable.
- **First things to do:**
    1. Create one [Data Sync](../data-sync/index.md) for the incident, or join the one the Controller names. It becomes the shared record of markers, shapes, photos and files, with a history of changes.
    2. Turn on the [External Feeds](../feeds/index.md) that matter, such as [CAP-NZ](../feeds/cap-nz.md) alerts, aircraft (ADS-B) and vessels (AIS).
    3. Ask [RELAY](../reference/relay.md), the built-in assistant, for road closures and hazard information.
    4. Plan the handover at shift change. Only an **Owner** can change the default role, password or description, or delete a Data Sync, so check who the owners are before you leave. See [Using Missions](../data-sync/using-missions.md).
- **Watch out for:** the role label. TAK's role list does not match CIMS, and **Safety**, **Welfare** and **Public Information Management** have no role at all. Pick the closest option (for example **HQ**) and rely on your callsign and the radio for the rest. See [Colour Coding](../concepts/colour-coding.md#roles-the-other-half-of-your-map-symbol).

CIMS function colours (the colours on vests and armbands) are not used on the map. A TAK dot is coloured by the agency's function, such as fire or health.

### How each CIMS function can use TAK.NZ

??? note "Show the nine CIMS functions"

    | CIMS function | What it does | How it can use TAK.NZ |
    |---|---|---|
    | Control | Controls and coordinates the response | Watch the whole picture. Own the incident Data Sync. |
    | Safety | Advises on risks to response personnel | See where every responder is. Mark hazards and draw [exclusion zones](shapes.md). |
    | Intelligence | Collects and analyses information | Use the [feeds](../feeds/index.md), photos in a Data Sync, and [RELAY](../reference/relay.md). |
    | Planning | Plans activities and resources | Draw search areas and routes. In TAKX, use the terrain and elevation tools. |
    | Operations | Tasks teams and tracks the action plan | Track teams by colour and role letter. Message them in [GeoChat](geochat.md). |
    | Logistics | Provides people, equipment and facilities | Mark staging areas and resupply points. Share files as a [Data Package](../data-packages/index.md). |
    | Public Information Management | Develops messages to the public | TAK.NZ is not a public channel and has no role for this function. Use the map to check facts before a message goes out. |
    | Welfare | Delivers welfare services to affected people | Welfare organisations are on the Coordination channels. Mark welfare centres on the map. |
    | Recovery (in response) | Starts recovery during the response | Keep the incident Data Sync as the record, with its history, for the handover to recovery. |

    TAK.NZ has no role for Safety, Welfare or Public Information Management. See the role label note above.

<!-- REVIEW: confirm with an IMT practitioner that HQ is the right suggestion for IMT roles, that one Data Sync per incident matches how agencies run a response, and that each "How it can use TAK.NZ" line is realistic for that function. -->

## :material-office-building: Coordination centre (EOC, ECC and NCC)

You coordinate from a fixed coordination centre. In CIMS these are the Emergency Operations Centre (EOC, local), the Emergency Coordination Centre (ECC, regional) and the National Coordination Centre (NCC, national). You work across many agencies.

- **Client:** [CloudTAK](../clients/cloudtak.md) or [TAKX](../clients/takx.md) on a large screen.
- **Channels:** the Coordination channels for your region. A national centre also uses `Coordination - All of New Zealand`, and a wider event can use `All of North Island` or `All of South Island`. NEMA and CDEM Groups are in Coordination only, so you will not see Response channels. See [Channel Structure](../concepts/channels.md#response-and-coordination-channels).
- **First things to do:**
    1. Turn on the Coordination channel for each affected region.
    2. Turn on [CAP-NZ](../feeds/cap-nz.md) so official alerts show as shaded areas on the map.
    3. Share a [Data Package](../data-packages/index.md) or a [Data Sync](../data-sync/index.md) with lifeline utilities and welfare organisations that are not on the Response channels.
    4. Check the [colour](../concepts/colour-coding.md) of each track, so you can see at a glance which functions are on scene.
- **Watch out for:** assuming everyone sees what you see. Response channels are Emergency Services only, so a marker placed there does not reach a utility on Coordination. Share it to the Coordination channel as well.
<!-- REVIEW: confirm how escalation from Response to Coordination is expected to work in practice, whether the centres normally also hold Response access, and which Coordination channel each level (EOC, ECC, NCC) should use. -->

## :material-account-cog: Team admin

You manage a team's people in Team Manager, not on the map.

- **Client:** [Team Manager](https://team.tak.nz/) in a browser. A phone works too.
- **First things to do:**
    1. [Review access requests](../getting-started/team-administration.md#reviewing-access-requests) as they arrive. Members cannot sign in until you approve them.
    2. Check each member's callsign, role and colour. See [Callsigns](../concepts/callsigns.md).
    3. [Manage channels](../getting-started/team-administration.md#managing-channels) for your team.
    4. When someone loses a phone, [view their devices and revoke them](../getting-started/team-administration.md#managing-members). Use **Team Devices** for shared devices such as a vehicle tablet.
- **Watch out for:** a wrong callsign prefix. Every callsign must start with the organisation prefix. See [Callsigns](../concepts/callsigns.md).

## :material-handshake: Liaison and foreign partners

You support a response from another agency or from overseas, or you are a New Zealander deployed overseas.

- **Client:** the [TAK.NZ app](../clients/tak-nz-app.md) or [CloudTAK](../clients/cloudtak.md). Both sign in with your TAK.NZ account.
- **Callsign:** foreign partners use `[COUNTRY]-[FUNCTION]-[SUFFIX]`, for example `AUS-FIRE-NSWRFS-Unit1`. See [Callsigns](../concepts/callsigns.md).
- **Channels:** you join the Response or Coordination channel for the incident, not a country channel. Which tier depends on your function code. See [Foreign partner channels](../concepts/channels.md#foreign-partner-channels). New Zealand personnel deployed overseas use the `Overseas - [Country]` channel instead.
- **First things to do:**
    1. Ask your TAK.NZ contact to set up your account and function code.
    2. Check that your dot shows the colour of your function, such as Red for fire. See [Colour Coding](../concepts/colour-coding.md).
- **Watch out for:** joining a channel you do not have access to. If an expected channel is missing, ask your admin before assuming the map is empty.

## Related

- [Using TAK](index.md): everyday tasks, step by step
- [Channel Structure](../concepts/channels.md): who can see what
- [Glossary](../concepts/glossary.md): the terms used in these docs

# Colour Coding

Every user on the TAK.NZ map is shown as a colour-coded dot. **The colour tells you what someone does, not which organisation employs them.**

!!! abstract "In short"
    Read the colour for the **job** (fire, health, police and so on). Read the [callsign](callsigns.md) for the **organisation**. The letters inside the dot are the **role** for this incident.

## Why function, not organisation

During a multi-agency response, the question you need answered in the half-second you spend looking at a dot is *what kind of responder is that?* — a fire crew, a paramedic, a police unit. The specific employer matters far less in that moment, and it is already carried by the [callsign](callsigns.md).

Naming the colours by function has three practical consequences:

- **Foreign partners fit without special handling.** Australian fire crews supporting FENZ during a wildfire appear Red, because they are doing fire and rescue. Their nationality is in the callsign (`AUS-FIRE-NSWRFS-Unit1`), not the colour.
- **New organisations don't need new colours.** TAK provides exactly **14 team colours and no more**. A scheme named after organisations runs out; a scheme named after functions absorbs newcomers into an existing category.
- **The map stays readable as the network grows.** Coastguard and Surf Life Saving both do marine rescue. On a coastal callout, "there is a marine rescue asset here" is the operationally useful fact — not which of the two organisations it belongs to.

## Colour mapping

The 13 colours in use, at a glance:

<div class="tak-swatches">
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#E53935"></span><span><strong>Red</strong>Fire & Rescue</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#1E88E5"></span><span><strong>Blue</strong>Police, Border & Law Enforcement</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#43A047"></span><span><strong>Green</strong>Health & Ambulance</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#FB8C00"></span><span><strong>Orange</strong>Land Search & Rescue</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#00897B"></span><span><strong>Teal</strong>Marine Search & Rescue</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#D81B60"></span><span><strong>Magenta</strong>Maritime & Aviation Authority</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#8E24AA"></span><span><strong>Purple</strong>Emergency Management & Coordination</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#6D4C41"></span><span><strong>Brown</strong>Military</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#1B5E20"></span><span><strong>Dark Green</strong>Conservation & Land Management</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#FDD835"></span><span><strong>Yellow</strong>Roading & Transport Network</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#1A237E"></span><span><strong>Dark Blue</strong>Lifeline Utilities</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#6A1B1A"></span><span><strong>Maroon</strong>Humanitarian & Welfare</span></div>
  <div class="tak-swatch"><span class="tak-swatch-dot" style="background:#E0E0E0"></span><span><strong>White</strong>Vendor & Technical Support</span></div>
</div>

The table below lists who each colour covers.

| Colour | Function | Covers |
|---|---|---|
| :material-circle:{ style="color: #E53935" } Red | **Fire & Rescue** | Fire and Emergency New Zealand (FENZ), including rural fire and USAR; foreign fire services and wildfire crews |
| :material-circle:{ style="color: #1E88E5" } Blue | **Police, Border & Law Enforcement** | New Zealand Police; New Zealand Customs Service, Immigration New Zealand; foreign police and border agencies |
| :material-circle:{ style="color: #43A047" } Green | **Health & Ambulance** | Hato Hone St John, Wellington Free Ambulance, air ambulance and rescue helicopter; Health New Zealand (Te Whatu Ora), public health units; foreign medical teams and field hospitals |
| :material-circle:{ style="color: #FB8C00" } Orange | **Land Search & Rescue** | Land Search and Rescue NZ (LandSAR), Alpine Cliff Rescue, Cave SAR; foreign land SAR teams |
| :material-circle:{ style="color: #00897B" } Teal | **Marine Search & Rescue** | Coastguard New Zealand, Surf Life Saving New Zealand; foreign marine rescue crews |
| :material-circle:{ style="color: #D81B60" } Magenta | **Maritime & Aviation Authority** | Maritime New Zealand, Rescue Coordination Centre NZ (RCCNZ), harbourmasters, port authorities; Airways, airport authorities |
| :material-circle:{ style="color: #8E24AA" } Purple | **Emergency Management & Coordination** | National Emergency Management Agency (NEMA), CDEM Groups, EOC and ECC personnel, welfare coordination; foreign civil defence agencies |
| :material-circle:{ style="color: #6D4C41" } Brown | **Military** | New Zealand Defence Force (NZDF); foreign military |
| :material-circle:{ style="color: #1B5E20" } Dark Green | **Conservation & Land Management** | Department of Conservation (DOC); regional council land, river and flood management teams |
| :material-circle:{ style="color: #FDD835" } Yellow | **Roading & Transport Network** | NZTA and its contracted maintenance and alliance partners; territorial authority roading teams; KiwiRail |
| :material-circle:{ style="color: #1A237E" } Dark Blue | **Lifeline Utilities** | Electricity (Transpower, lines companies), water and wastewater, gas, fuel, telecommunications |
| :material-circle:{ style="color: #6A1B1A" } Maroon | **Humanitarian & Welfare** | New Zealand Red Cross, Salvation Army, Victim Support, iwi and community welfare providers |
| :material-circle:{ style="color: #E0E0E0; border: 1px solid #999;" } White | **Vendor & Technical Support** | TAK.NZ platform operators, integrators, and vendor technical staff |

Every foreign partner function code maps to exactly one colour in this table, so a foreign track is coloured by the same rule as a domestic one. See [Callsigns](callsigns.md) for the code list.

## Reserved colour

| Colour | Status |
|---|---|
| :material-circle:{ style="color: #00ACC1" } Cyan | Reserved — not currently assigned |

TAK's 14 team colours cannot be extended, so the last unassigned colour is held rather than spent. It will be allocated when a category emerges that genuinely cannot fold into an existing function — community and iwi response, and animal welfare, are the current candidates.

!!! note "Why some organisations share a colour"
    Health New Zealand shares Green with the ambulance services, and Customs shares Blue with Police, because in each case the field function is the same one. This also makes the palette easier to read: TAK's colour set contains four blues and two greens, and fewer near-identical colours means fewer misreads on a small screen in poor light.

## How your colour is assigned

Your colour follows from your organisation's function, so you don't normally choose it — it's configured when your account is set up and applied by your client automatically. See [Account Management](../getting-started/account-management.md) if your colour looks wrong for the work you do.

Personnel who hold roles in more than one organisation use the colour and [callsign prefix](callsigns.md) for whichever role they're performing during the current incident.

## Roles: the other half of your map symbol

Colour is only half of what your dot conveys. The other half is your **role**, shown as letters or a symbol inside the dot: for example **TL** for Team Lead, **HQ** for Headquarters, or **+** for Medic.

The two carry deliberately different information:

| | Carries | Changes |
|---|---|---|
| **Colour** | Your discipline — what kind of responder you are | Rarely. Set with your account. |
| **Role** | Your function in *this* response — team leader, incident management, medical, communications | Per incident, as your assignment changes |

That split matters for CIMS (the Coordinated Incident Management System): a FENZ station officer might lead a crew in the morning and sit in the Incident Management Team in the afternoon. Their colour stays Red; their role changes.

### Setting your role

You set your own role. Change it when you are given a role in a response, and change it back at handover or stand-down. Your role is a label: it does not change what you can see or do.

| Client | Where to change it | Role you start with |
|---|---|---|
| [TAK.NZ app](../clients/tak-nz-app.md) and [CloudTAK](../clients/cloudtak.md) | **Settings** > **Callsign & Device Preferences** > **User Role** | The role in your Team Manager profile |
| [ATAK](../clients/atak.md) | **Settings** > **Callsign and Device Preferences** > **Device Preferences** > **My Role**. The CIMS roles are in the **CIMS** set. | Team Member |
| [TAKX](../clients/takx.md) | **Settings** > **My Preferences** > **Role**. [Import the CIMS roles](../clients/takx.md#adding-the-cims-roles) first. | Team Member |

The example dots below are blue. Yours has your own [colour](#colour-mapping).

On Android, you can also set an ATAK role from the tables below. On the phone running ATAK, tap **Open in ATAK**. To use another screen, select **Show QR code** and scan it with the phone's camera. Answer **Yes** when ATAK asks to apply the settings. At stand-down, do the same with **Team Member**. In the TAK.NZ app, CloudTAK and TAKX, change your role in the settings above.

[:material-file-download: Printable ATAK role cards (PDF)](../assets/downloads/atak-role-cards.pdf)

### CIMS roles

Use these when you hold a CIMS function or command role in an incident. They follow the [Coordinated Incident Management System, 3rd edition](https://www.civildefence.govt.nz/strategy-capability/cims). The letters are TAK.NZ's own.

| Dot | Role | What you do |
|:---:|---|---|
| ![Controller dot](../assets/images/roles/controller.png){ width=40 .off-glb } | **Controller** | Control and coordinate the response, as Incident, Local or Regional Controller.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Controller&key3=customRoleAbbreviation&type3=string&value3=IC&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Controller role in ATAK](../assets/images/role-qr/controller.svg){ .off-glb }</details> |
| ![Response Manager dot](../assets/images/roles/response-manager.png){ width=40 .off-glb } | **Response Manager** | Help the Controller manage tasks and run the coordination centre.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Response%20Manager&key3=customRoleAbbreviation&type3=string&value3=RM&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Response Manager role in ATAK](../assets/images/role-qr/response-manager.svg){ .off-glb }</details> |
| ![Safety dot](../assets/images/roles/safety.png){ width=40 .off-glb } | **Safety** | Advise on risks to response personnel, as Safety Manager or Safety Advisor.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Safety&key3=customRoleAbbreviation&type3=string&value3=SO&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Safety role in ATAK](../assets/images/role-qr/safety.svg){ .off-glb }</details> |
| ![Intelligence dot](../assets/images/roles/intelligence.png){ width=40 .off-glb } | **Intelligence** | Collect and analyse information.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Intelligence&key3=customRoleAbbreviation&type3=string&value3=IN&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Intelligence role in ATAK](../assets/images/role-qr/intelligence.svg){ .off-glb }</details> |
| ![Planning dot](../assets/images/roles/planning.png){ width=40 .off-glb } | **Planning** | Plan response activities and resource needs.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Planning&key3=customRoleAbbreviation&type3=string&value3=PL&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Planning role in ATAK](../assets/images/role-qr/planning.svg){ .off-glb }</details> |
| ![Operations dot](../assets/images/roles/operations.png){ width=40 .off-glb } | **Operations** | Task, coordinate and track the Action Plan.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Operations&key3=customRoleAbbreviation&type3=string&value3=OP&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Operations role in ATAK](../assets/images/role-qr/operations.svg){ .off-glb }</details> |
| ![Logistics dot](../assets/images/roles/logistics.png){ width=40 .off-glb } | **Logistics** | Provide people, equipment, supplies and facilities.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Logistics&key3=customRoleAbbreviation&type3=string&value3=LG&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Logistics role in ATAK](../assets/images/role-qr/logistics.svg){ .off-glb }</details> |
| ![Public Information Management dot](../assets/images/roles/public-information.png){ width=40 .off-glb } | **Public Information Management** | Develop and deliver messages to the public.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Public%20Information%20Management&key3=customRoleAbbreviation&type3=string&value3=PI&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Public Information Management role in ATAK](../assets/images/role-qr/public-information.svg){ .off-glb }</details> |
| ![Welfare dot](../assets/images/roles/welfare.png){ width=40 .off-glb } | **Welfare** | Coordinate welfare services for affected people and animals.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Welfare&key3=customRoleAbbreviation&type3=string&value3=WF&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Welfare role in ATAK](../assets/images/role-qr/welfare.svg){ .off-glb }</details> |
| ![Recovery dot](../assets/images/roles/recovery.png){ width=40 .off-glb } | **Recovery** | Start recovery management during the response.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Recovery&key3=customRoleAbbreviation&type3=string&value3=RC&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Recovery role in ATAK](../assets/images/role-qr/recovery.svg){ .off-glb }</details> |
| ![Liaison Officer dot](../assets/images/roles/liaison-officer.png){ width=40 .off-glb } | **Liaison Officer** | Link a support agency with the response.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Liaison%20Officer&key3=customRoleAbbreviation&type3=string&value3=LO&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Liaison Officer role in ATAK](../assets/images/role-qr/liaison-officer.svg){ .off-glb }</details> |
| ![Iwi/Māori Representative dot](../assets/images/roles/iwi-maori-representative.png){ width=40 .off-glb } | **Iwi/Māori Representative** | Represent iwi and Māori interests and advise the Controller.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=Iwi%2FM%C4%81ori%20Representative&key3=customRoleAbbreviation&type3=string&value3=IW&key4=customRoleUseTypeIcon&type4=boolean&value4=false)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Iwi/Māori Representative role in ATAK](../assets/images/role-qr/iwi-maori-representative.svg){ .off-glb }</details> |

Pick the function you work in, whether or not you lead it. Apps that cannot show CIMS roles show **HQ** instead.

CIMS vest colours are not used on the map: your dot keeps your agency's colour.

### Field and general roles

| Dot | Role | Choose it when |
|:---:|---|---|
| ![Team Member dot](../assets/images/roles/team-member.png){ width=40 .off-glb } | **Team Member** | You are part of a team and have no other role below. This is the usual starting role.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=Team%20Member&key2=customRole&type2=string&value2=&key3=customRoleAbbreviation&type3=string&value3=)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Team Member role in ATAK](../assets/images/role-qr/team-member.svg){ .off-glb }</details> |
| ![Team Lead dot](../assets/images/roles/team-lead.png){ width=40 .off-glb } | **Team Lead** | You lead a team in the field.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=Team%20Lead&key2=customRole&type2=string&value2=&key3=customRoleAbbreviation&type3=string&value3=)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Team Lead role in ATAK](../assets/images/role-qr/team-lead.svg){ .off-glb }</details> |
| ![Medic dot](../assets/images/roles/medic.png){ width=40 .off-glb } | **Medic** | You provide medical care.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=Medic&key2=customRole&type2=string&value2=&key3=customRoleAbbreviation&type3=string&value3=)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the Medic role in ATAK](../assets/images/role-qr/medic.svg){ .off-glb }</details> |
| ![RTO dot](../assets/images/roles/rto.png){ width=40 .off-glb } | **RTO** | You are the radio operator.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=RTO&key2=customRole&type2=string&value2=&key3=customRoleAbbreviation&type3=string&value3=)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the RTO role in ATAK](../assets/images/role-qr/rto.svg){ .off-glb }</details> |
| ![K9 dot](../assets/images/roles/k9.png){ width=40 .off-glb } | **K9** | You work with a search or detection dog.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=K9&key2=customRole&type2=string&value2=&key3=customRoleAbbreviation&type3=string&value3=)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the K9 role in ATAK](../assets/images/role-qr/k9.svg){ .off-glb }</details> |
| ![HQ dot](../assets/images/roles/hq.png){ width=40 .off-glb } | **HQ** | You work at a command post or coordination centre and no CIMS role fits.<br>[Open in ATAK (Android)](tak://com.atakmap.app/preference?key1=atakRoleType&type1=string&value1=HQ&key2=customRole&type2=string&value2=&key3=customRoleAbbreviation&type3=string&value3=)<details class="tak-qr"><summary>Show QR code</summary>![QR code that sets the HQ role in ATAK](../assets/images/role-qr/hq.svg){ .off-glb }</details> |
| ![Sniper dot](../assets/images/roles/sniper.png){ width=40 .off-glb } | **Sniper** | Only if your agency uses it. It comes with TAK and is not part of CIMS. |
| ![Forward Observer dot](../assets/images/roles/forward-observer.png){ width=40 .off-glb } | **Forward Observer** | Only if your agency uses it. It comes with TAK and is not part of CIMS. |

## Related

- [Callsigns](callsigns.md): the naming schema that identifies each track alongside its colour
- [Channel Structure](channels.md): how these functions are grouped for coordination
- [ATAK](../clients/atak.md): how colours and role letters are drawn on the map
- [Glossary](glossary.md): the terms used in these docs

---
description: How to see, create and manage private channels shared between organisations in TAK Team Manager.
---

# Joint Channels

A joint channel, such as `Joint - Kauri`, lets chosen people from two or more organisations see each other in TAK. Other organisations cannot see that the channel exists. You manage joint channels on the **Joint Channels** page in TAK Team Manager at [https://team.tak.nz/](https://team.tak.nz/).

!!! abstract "In short"
    Only the people an admin adds get the channel. Everyone on it can see each other's callsigns and positions. Every joint channel has an end date.

For a multi-agency incident, use the regional [Response or Coordination channel](../concepts/channels.md#response-and-coordination-channels). A joint channel is for work between certain people from a few organisations that others should not see.

## Who can see a joint channel

A joint channel exists only for:

- the people added to it
- the admins of the organisations on it
- TAK.NZ

There is no list of joint channels to browse, and you cannot ask to join one.

!!! warning "Private, but not for classified information"
    TAK.NZ and the administrators of its servers can see every joint channel. Do not treat a joint channel as a classified system.

**Joint Channels** appears in the menu when you are on a joint channel, or when you are an admin of a New Zealand organisation. Admins of a foreign partner organisation see it once their organisation is on a channel.

## Seeing your joint channels

**Your joint channels** lists the channels you are on, which organisations each one is shared with, and how long you have it. In TAK and on your Dashboard they appear under **Joint**.

![The Joint Channels page for an organisation admin, with their own channel and the channels their organisation is on](../assets/images/team-manager/joint-channels.webp)

A channel you have just been added to is not available on your device immediately, so allow some time before you need it. It starts switched on.

## For organisation admins

These tasks are for admins of the organisation itself. Admins of a sub-team see the same page as members.

### Creating a joint channel

Admins of a New Zealand organisation can create one.

1. Click **Create joint channel**.
2. Enter a channel name of 2 to 40 letters, numbers, spaces or hyphens, and a description if you want one. Everyone on the channel sees both in TAK, so do not name a unit, target or operation.
3. Under **Share with**, choose the other organisations.
4. Set an end date, at most 12 months from today.
5. Click **Create channel**.

![The Create joint channel dialog, with a name, description, one organisation ticked and an end date](../assets/images/team-manager/joint-channel-create.webp)

Your organisation owns the channel. The organisations you chose join straight away and their admins get an email. Each of them sees which other organisations are on it. Nobody gets the channel until an admin adds them.

You can choose organisations that are public in Team Manager. A private organisation has to create the channel and invite you, or TAK.NZ can invite it.

A channel name is never used twice. If Team Manager says a name is not available, choose another.

### Adding your people

Open the channel with **Manage**, then choose who needs it:

- **Add person**: one member of your organisation.
- **Add team**: everyone in a team and its sub-teams. People who join the team later get the channel, and people who leave it lose it.

You cannot add your whole organisation. Anyone who leaves your organisation, or whose account is suspended, loses the channel. You see names for your own organisation's people, and only a count for other organisations.

![A joint channel's page, with two organisations, a third waiting for approval, and the people added by your organisation](../assets/images/team-manager/joint-channel-page.webp)

### Private teams

If you add a private team, a team with a private team below it, or a person in one, the other organisations see things they otherwise would not: each person's position, and their callsign, which can include the team code. Team Manager asks you to confirm that you have told the people concerned.

![The warning shown when adding a private team, with a box to tick to confirm the people concerned have been told](../assets/images/team-manager/joint-channel-private-team.webp)

### Inviting another organisation

The owner can add an organisation later with **Invite organisation**. A new organisation would see everyone already on the channel, so every organisation with people there, other than the one inviting, has to approve first.

- Until they have all approved, the invitation shows **Waiting for approval** and the invited organisation does not see the channel.
- An organisation that adds its first people while an invitation is waiting is also asked.
- If no other organisation has people on the channel, the invited organisation joins straight away.
- The owner can **Withdraw** an invitation.

### Approving a new organisation

When your approval is needed, you get an email and the request appears under **Joint channel approvals** on the **Tasks** page (`/tasks`). Click **Review**, then **Approve** or **Decline**.

![The approval dialog, naming the organisations on the channel and what the new one would see](../assets/images/team-manager/joint-channel-approval.webp)

If any organisation declines, the new one is not added and the owner gets an email.

### End dates, leaving and ending

The channel covers the whole of its end date, and then everyone loses it. Admins of every organisation on it get an email 14 days and 3 days before. The owner can extend the end date with **Edit**, as often as needed, up to 12 months ahead each time.

| Action | Who | What happens |
|---|---|---|
| **Edit** | Owner | Changes the end date or description |
| **Leave** | Any organisation | Your organisation and your people come off the channel |
| **Remove** | Owner | Takes another organisation off |
| **End channel** | Owner | Everyone loses the channel straight away |

A channel that has ended cannot be reopened. If the owner leaves, the New Zealand organisation that has been on the channel longest takes over. If there is none, TAK.NZ looks after it. When the last organisation leaves, the channel ends.

## Foreign partner organisations

A foreign partner organisation can be invited to a joint channel. Its admins add its people and approve new organisations like any other. It cannot create joint channels.

## Related

- [Channel Structure](../concepts/channels.md): how channels are structured across TAK.NZ
- [Overseas Deployments](overseas-deployments.md): channels for people working outside New Zealand
- [Team Administration](team-administration.md): managing your team's members and channels

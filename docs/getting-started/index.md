# Create Your Account

Before you can use any TAK.NZ client, you need an account. Your account, your team membership, and your device enrolments are all managed through **TAK Team Manager**, TAK.NZ's account portal.

!!! abstract "In short"
    Request access, wait for your team admin to approve you, set up your sign-in, then use the TAK.NZ app or CloudTAK. Once you are in, follow [Your first 10 minutes](first-10-minutes.md).

```mermaid
flowchart LR
    A["1. Request access<br/>on team.tak.nz"] --> B["2. Your team admin<br/>approves you"]
    B --> C["3. Set up your sign-in<br/>password and passkey"]
    C --> D["4. Choose a client<br/>App, browser or<br/>advanced client"]
```

<!-- video: get-started -->

## Step 1: Request access

If you don't already have an account, go to [https://team.tak.nz/request-access](https://team.tak.nz/request-access) in your browser. This page, along with the rest of Team Manager and CloudTAK, works fine in a mobile browser — you don't need a desktop or laptop for any of these steps.

![The Request TAK.NZ Access form, with email address and optional sign-up code fields](../assets/images/team-manager/request-access.webp){ align=right width=300 }

1. **Enter your email address.** If your team gave you a sign-up code (an 8-character code shaped like `XXXX-XXXX`), enter that too — it pre-selects your team so you don't have to find it in a list. You may also need to complete a quick, invisible spam check.
2. **Check your email.** You'll receive a verification link confirming the address is really yours — you haven't been approved for a team yet at this point.
3. **Click the link and fill in your details.** You'll land back on the Request Access page with your name fields and a team dropdown (already locked in if you used a sign-up code). Add a short reason for requesting access, and accept the terms of service if shown.
4. **Wait for approval.** You'll see a "Request Submitted" confirmation. A team admin now needs to review and approve your request — there's no live status page, so watch your inbox for a welcome email.

!!! note "Email domain doesn't match a team?"
    If your email's domain doesn't match any existing team, you'll be offered an "Organisation Interest" form instead. This tells TAK.NZ that someone from your organisation wants access, even though no team exists for you yet.

If you already have an account, just go to [https://team.tak.nz/](https://team.tak.nz/) and log in directly — see [Signing in later](#signing-in-later) below.

## Step 2: Sign in

### Your first sign-in

When your account is approved, you get a welcome email. It names your team and username, gives the address of the sign-in page, and has a one-time link to set up your sign-in. The link works once and for 24 hours. If it expires, or you're interrupted part way, ask your team admin to resend it.

Set aside a few minutes and have your phone with you. Open the link only when you're ready. You'll go through these steps:

1. **Choose a password.** At least 16 characters. A sentence or a few unrelated words works well. There's no need for capitals, numbers or symbols, and very common passwords aren't accepted.
2. **Add a second step.** Choose a passkey (it uses your fingerprint, face or device PIN) or an authenticator app on your phone.
3. **Save your recovery codes.** You're shown ten one-time codes. Keep them somewhere safe, such as a password manager. They let you sign in if you lose your phone.
4. **Sign in.** You land on the sign-in page. Sign in with your password and your passkey, authenticator app or a recovery code.

If you already have an account and are approved for another team, you get a shorter email that says to sign in as usual. There's nothing to set up again.

### Signing in later

![The TAK.NZ sign-in page, with password and passkey options](../assets/images/team-manager/login.webp){ align=right width=300 }

Go to [https://team.tak.nz/](https://team.tak.nz/) and click the login button. You're redirected to **Authentik** (TAK.NZ's identity provider) to sign in, then brought back to your Team Manager Dashboard automatically. A Team Manager sign-in lasts up to 16 hours, then you sign in again. To add or change a passkey, see [Account Management](account-management.md).

## Step 3: Choose your client

Once you're logged in, your Team Manager **Dashboard** is home base. Most people only need one of the two recommended clients. Both sign in with your TAK.NZ account, so there is nothing to enrol.

| Option | What it is | Best for |
|---|---|---|
| **TAK.NZ app** | TAK.NZ's own app for iPhone, iPad and Android | Field operators who need TAK on a phone or tablet |
| **CloudTAK** | Browser-based TAK interface, no install required | Quick exploration, desktop users, evaluators |

If you need ATAK plugins or the full ATAK toolset, use an advanced client (ATAK, TAK Aware or TAKX) instead. Click **Enroll Advanced Client** on your Dashboard to enrol one. See [Choosing a Client](choosing-a-client.md).

!!! tip "New to TAK? Start here"
    If you're not sure where to start, use **CloudTAK** first. It requires no app installation and runs directly in your browser, so you can get a feel for channels, the map, and the basics before installing the app. Once your account is set up, you can go straight to [https://map.tak.nz/](https://map.tak.nz/) to open it directly, instead of going through Team Manager each time.

## Next steps

- New to Team Manager itself? See [Account Management](account-management.md).
- Ready to pick a client and get set up? See [Choosing a Client](choosing-a-client.md).

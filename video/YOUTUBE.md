# Uploading to YouTube

`upload.mjs` uploads the built videos to [@tak-nz](https://www.youtube.com/@tak-nz) with their titles, descriptions, captions, playlists and settings. It needs a one-time setup.

## Before you start

Use a Google account that **owns** the channel (the account itself, or an owner of its Brand Account). Access given through YouTube Studio "Permissions" does not work with the API. To check, open YouTube Studio, then Settings > Permissions.

## 1. Create the project

1. Open https://console.cloud.google.com/projectcreate. Name it `tak-nz-youtube` and create it. No billing account is needed.
2. Check that the new project is selected in the top bar.
3. Open https://console.cloud.google.com/apis/library/youtube.googleapis.com and click **Enable**.

## 2. Set up the consent screen

1. Open https://console.cloud.google.com/auth/overview and click **Get started**.
2. App name `TAK.NZ video upload`, support email: yours.
3. Audience: **External**.
4. Contact email: yours. Accept the policy and click **Create**.
5. Open **Audience** in the left menu, click **Publish app** and confirm. The status must read **In production**. In "Testing", Google ends the sign-in after 7 days.

Do not submit the app for verification. It is for your own use.

## 3. Create the client

1. Open **Clients** in the left menu, then **Create client**.
2. Application type: **Desktop app**. Name: `uploader`. Click **Create**.
3. Click **Download JSON** straight away. The secret cannot be downloaded later.
4. Put the file on the build machine as `~/.youtube/client_secret.json`:

```bash
mkdir -p ~/.youtube && chmod 700 ~/.youtube
cat > ~/.youtube/client_secret.json   # paste the file's contents, Enter, then Ctrl+D
chmod 600 ~/.youtube/client_secret.json
```

Treat it as a secret. Do not commit it.

## 4. Sign in

```bash
cd /home/ubuntu/GitHub/TAK-NZ/user-docs
node video/upload.mjs login
```

1. Open the address it prints. Choose your account, then the **TAK.NZ** channel.
2. Google shows "Google hasn't verified this app". Click **Advanced**, then **Go to TAK.NZ video upload**.
3. Allow the access.
4. If the next page does not load, copy its address (it starts with `http://127.0.0.1:8765`), paste it into the terminal and press Enter.

The command ends with `Signed in to ... (@tak-nz)`.

## 5. Channel setting the API cannot change

In YouTube Studio, open Settings > Community (the label may be "Upload defaults" > "Advanced settings") and turn **comments off for new videos**. Do this before the first upload.

## 6. Upload

```bash
node video/upload.mjs plan      # review titles and descriptions
node video/upload.mjs upload    # everything, as Unlisted
node video/upload.mjs publish   # after you have checked them: make them Public
node video/upload.mjs order     # sort the playlists (upload does this too)
```

A name, such as `place-a-marker` or `place-a-marker-desktop`, limits `upload` and `publish` to that video.

The promo videos are uploaded the same way, by name (`search-and-rescue`). They go in the "TAK.NZ use cases" playlist and get a custom thumbnail, which YouTube allows only on a channel verified by phone.

`youtube-videos.json` records the video IDs; commit it. A finished step is never repeated. If you hit a daily limit, run the command again the next day.

Replacing the file of an uploaded video is not possible. For a new recording, delete the entry from `youtube-videos.json`, upload again (new link), and delete or hide the old video in Studio.

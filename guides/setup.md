# Setup guide

[En español](setup.es.md)

You need a computer, both phones, a **personal** Google account (work and school accounts often block step 1), and a free GitHub account. Plan on about 45 minutes.

## 1. Create your receiver

This is the part that saves recordings to your Google Drive.

1. Go to [script.google.com](https://script.google.com) and choose **New project**.
2. Delete what is there. Paste in everything from [`receiver/Code.gs`](../receiver/Code.gs) and save.
3. In the toolbar, choose the function **setup** and press **Run**.
4. Approve the permissions. Google warns that the app is not verified, because it is your own private script. Choose **Advanced**, then continue.
5. The log shows a **KEY**. Copy it somewhere private and treat it like a password.

## 2. Connect Telegram, then publish the receiver

1. Install the free **Telegram** app on your phone and allow notifications.
2. In Telegram, search for **@BotFather** (with the blue check). Send `/newbot`, pick any name, then a username that ends in `bot`.
3. BotFather replies with a token. Keep it private. Then open your new bot, press **Start** and send it "hi".
4. In Apps Script, open **Project Settings** (the gear), then **Script Properties**. Add one named `TELEGRAM_TOKEN`, paste the token as its value, and save.
5. Go back to the code and run **setup** again. The log should say **TELEGRAM: working**, and a message arrives on your phone.
6. Choose **Deploy**, then **New deployment**, then the type **Web app**. Set *Execute as* to **Me** and *Who has access* to **Anyone**. Deploy and copy the URL that ends in `/exec`.

"Anyone" lets the phone send without signing in. The script refuses anything without your key and never shows your files.

## 3. Put the button online

1. On this project's GitHub page, choose **Use this template**, then **Create a new repository**. Make it public. If you don't see that button, choose **Fork**.
2. In your copy, open **Settings**, then **Pages**. Under *Build and deployment*, choose **Deploy from a branch**, the branch **main**, and the folder **/docs**. Save.
3. After a few minutes, reload that page to see your address.
4. Open the address. Fill in the URL, key and name, leave the ntfy channel empty, then press **Check and make the link**. It sends a test alert to your phone.

Your key never goes into GitHub. It exists only in the link, so share that link only with the person carrying the button.

## 4. Set up their phone

1. Send them the full link. Open it in **Safari** on an iPhone or **Chrome** on Android.
2. **iPhone:** open the page menu beside the address, then **Website Settings**, and set **Microphone** and **Location** to **Allow**. Then **Share**, **Add to Home Screen**, and turn **Open as Web App off**. With it on, the iPhone asks for the microphone again every time. **Android:** use the menu, then **Add to Home screen**.
3. Open it from the new icon. Press **Practice run** and allow location and microphone.
4. Close it completely, open it again, and practice once more. If it asks for permission again, make sure they know to tap **Allow**.

### If their iPhone uses Edge or Chrome as the default browser

The icon above would open in that browser, which asks for the microphone every time. Make the icon with Apple's Shortcuts app instead. Their default browser stays the same.

1. Open the link in Safari once and set **Microphone** and **Location** to **Allow**, as above.
2. In **Shortcuts**, tap **+** and add **Open URLs**. Paste the full link, then change `https://` at the beginning to `x-safari-https://`.
3. Name it **SOS** and choose **Add to Home Screen**. If it asks to open Safari, choose **Always Allow**.

Practice again after each iPhone update, since Apple could change this.

## Teach them when to press it

- **Early is better.** Press it when something first feels off, and stop it later if all is well.
- **If they are pulled over,** start it before anyone walks up, then set the phone down and keep both hands in view. Once an officer is there, don't reach for the phone. The [ACLU of Northern California](https://www.aclunc.org/sites/default/files/KYR%20-%20Black%20Brown%20Police%20Aug%2017%202020%20ENGLISH.pdf) gives the same advice about recording.
- **In danger, call 911 first** if they can.

## Listening to a recording

Download the alert's folder from Drive and unzip it. Open your button's address with `/listen.html` after it, and choose all the audio files. They play as one louder recording. Nothing is uploaded.

## 5. Test before relying on it

- [ ] The alert makes a sound on your phone, including with your night settings on
- [ ] The map link shows the right place
- [ ] Recordings appear in Drive under **SOS recordings** and play on your phone
- [ ] It works on cell data with Wi-Fi off
- [ ] Recordings arrive after a minute in airplane mode, once signal is back
- [ ] They can start it without help

Repeat the test after a new phone or a major phone update.

## More than one person

- **Another button:** open your button's address without anything after it and fill in the form again with the same URL and key, but a different name. Each person gets their own link, and their name appears in the alerts.
- **Another person to alert:** in Apps Script, open **Project Settings**, then **Script Properties**, and list both addresses in `EMAIL` with a comma between them. They get the emails for every button. Telegram still goes only to you. To let them hear recordings, share the **SOS recordings** folder in Drive.

## If something goes wrong

| What you see | What to try |
| --- | --- |
| Could not reach the receiver | Deploy again with access set to **Anyone**, and use the URL ending in `/exec` |
| The key is wrong | Run **setup** again. It shows the same key |
| The receiver is an older version | Paste in the current `Code.gs`, run **setup**, then **Deploy**, **Manage deployments**, edit, **New version** |
| No alert on your phone | Run **setup** and read the TELEGRAM line in the log. Check that Telegram notifications are on |
| Icon opens the setup page | It was saved from the short address. Delete it, open the full link, and add it again |
| Microphone or location blocked | Allow them for the site in the phone's settings |
| The link got out | In Apps Script, open **Project Settings**, delete the `KEY` script property, run **setup**, then make a new link |
| You changed `Code.gs` | **Deploy**, **Manage deployments**, edit, choose **New version**. The URL stays the same |

# SOS Button

**One press sends your family an alert, a location, and audio that saves as it records.**

[Leer en español](README.es.md) · [Set it up](guides/setup.md) · [Privacy](PRIVACY.md) · [Limits](#know-the-limits) · [Design notes](DESIGN.md)

SOS Button is a free, bilingual web app for a family member who is traveling or living alone. It opens from an icon on their phone like any other app. Recordings go to your own Google Drive, and there is no company account or subscription in the middle.

It was made with the eldest daughters of immigrant families in mind, the ones who end up being everyone's emergency contact and tech support.

| The button | After one press | En español |
| --- | --- | --- |
| ![A dark screen with one large red SOS button](guides/images/button-en.png) | ![Status screen showing the alert sent, the location shared and the recording saved](guides/images/alert-en.png) | ![The same status screen in Spanish](guides/images/alert-es.png) |

> [!WARNING]
> This is not an emergency service and it does not call 911 on its own. It is a backup that tells family. Test it on the actual phones before anyone relies on it.

## What it does

- **Alerts you** by Telegram message and by email, sent from your own Google account.
- **Shares a map link** as soon as the phone finds its location, and again as the person moves.
- **Records audio** in 10-second files that save to your Google Drive one at a time, so losing the phone does not lose what was already sent.
- **Waits out bad signal.** Unsent recordings stay on the phone and send when it is back online with the page open.
- **Works in English and Spanish.** The button and the alerts can each use a different language.
- **Joins the pieces for listening.** The page at `/listen.html` turns one alert's files into a single, louder recording without uploading anything.
- **Has a practice mode** so your family can rehearse without scaring anyone.

## How it works

![Diagram: one press on their phone goes to your private Google script, which only accepts your family's key. The script sends a Telegram alert with a map link, sends an email as a second alert, and saves audio and locations to your Google Drive.](guides/images/how-it-works-en.png)

Each family runs its own copy. There is no shared server, so no one, including the people who maintain this project, holds anyone else's recordings. Families who prefer [ntfy](https://ntfy.sh) can use it instead of Telegram, or alongside it as a route that does not depend on Google.

## Set it up

Plan on about 45 minutes with a computer and both phones. You need a personal Google account, a free GitHub account, and the free Telegram app. No coding.

**[Follow the setup guide](guides/setup.md)**

## Know the limits

- The screen has to stay on with the page open. Locking the phone, switching apps, or taking a call can stop the recording.
- An iPhone may ask for microphone permission again when the button is pressed. The setup guide explains how to avoid it.
- With no signal, nothing reaches you until signal returns.
- If the phone is destroyed, anything it had not sent yet is lost.
- Google limits free use. That is fine for one family, not for an organization.
- Some places require everyone's consent to record a private conversation. Check the rules where the phone will be used.

## How it was designed

The limits came first: free for any family, no coding, and nobody else holding the recordings. [The design notes](DESIGN.md) cover the decisions, what testing changed, and what is still unproven.

## Project layout

| Path | What it is |
| --- | --- |
| `docs/` | The app itself: one HTML page with no dependencies |
| `receiver/Code.gs` | The script that runs in your Google account |
| `guides/` | Setup guides in English and Spanish |
| `tests/` | Automated tests for the page and the receiver |

## Run the tests

You need Node.js 20 or newer and Python 3.

```bash
npm install
npx playwright install chromium
npm test
```

The tests press the button in a real browser with a fake microphone and location. They cover lost signal, a rejected upload, a failed email, and both languages. They do not replace a practice run on a real phone.

## Contributing

Corrections to the Spanish, other languages, and results from real phones are the most useful contributions. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). Free to use, copy and change. It comes with no warranty.

Claude, an AI assistant by Anthropic, wrote the code. The problem, limits, testing and decisions came from the maintainer. See the [design notes](DESIGN.md).

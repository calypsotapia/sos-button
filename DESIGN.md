# Design notes

Why SOS Button works the way it does, what changed along the way, and what is still unproven.

## The problem

Someone in the maintainer's family was about to travel alone. If something went wrong, the family needed to know right away, know where, and have a recording that did not depend on the phone surviving. The person carrying it needed to do all of that with one button, under stress.

Apps that do this exist. The ones with live audio charge a subscription. So the gap was access, not invention.

## What could not move

- **Free for any family.** No subscription, no developer fee, no paid hosting.
- **Works on the phone they already have.**
- **No coding to set it up.**
- **Nobody else holds a family's recordings**, including the maintainer.
- **English and Spanish** from the start.

## The main decisions

| Decision | Instead of | Why | What it costs |
| --- | --- | --- | --- |
| A web app | An App Store app | Apple charges $99 a year to publish, every year | Recording can stop if the phone locks or switches apps |
| Each family runs its own copy | One shared service | No one has to trust a stranger with recordings, and there is no server to pay for | About 45 minutes of setup |
| 10-second audio files | One long recording | Everything already sent is safe if the phone is lost | Pieces need joining, so there is a listening page |
| Settings live in the link | A login | One tap to open, and no secrets in the code | The link has to be kept private |
| Holding for 3 seconds to stop | A tap | A pocket or a stranger is less likely to end the alert | Slightly slower to stop on purpose |

## What testing changed

The first version passed its automated tests. Real phones and networks found the rest.

| What happened | What changed |
| --- | --- |
| A failed email could have held up the audio waiting behind it | Failed items wait their turn, and audio keeps sending |
| The first alert service (ntfy) was blocked on one network | Alerts can go out through the family's Google script instead |
| ntfy then refused messages from Google's shared servers | Alerts moved to Telegram, with ntfy kept as an optional extra |
| iPhone recordings were quiet | Turned on the iPhone's own voice processing, and the listening page raises the volume |
| The hosted page asked the user to sign in | The host kept new sites private by default. The page has to be public, and tested signed out |
| The iPhone asked for the microphone after every restart | The icon opens in Safari, which remembers the answer, even when another browser is the default |

The last one came from a simple objection: it took too many taps. That was right, and it was worth another round.

## What is still unproven

- It has been used on one family's phones. Other models may behave differently.
- The Safari shortcut relies on a link format Apple does not document for this use. An iPhone update could change it.
- It has not been reviewed by an outside security or accessibility specialist.

Reports from real phones are the most useful contribution. See [CONTRIBUTING.md](CONTRIBUTING.md).

## How it was made

The maintainer defined the problem, set the limits, tested every version on real phones and networks, and decided what was not good enough. Claude, an AI assistant by Anthropic, wrote the code and suggested most of the technical fixes.

The work followed five steps: **listen** to what the person would really do, **sort** the kind of problem and what could not move, **time it** around when it had to be useful, **equip** people to run it without help, and **check** what happened in real life. Check led back to listen several times.

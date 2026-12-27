# Privacy and security

| Information | Where it goes | Who can see it |
| --- | --- | --- |
| Audio | The phone, then your Google Drive | You, and anyone you share the folder with |
| Locations | Your Google Drive, your email, and Telegram (or ntfy) | You and the service that delivers the alert |
| Telegram token | Your Apps Script settings only | You |
| Key and optional ntfy channel | Your Apps Script settings and the button link | You and anyone who has the link |

- **The project collects nothing.** There are no analytics, ads or shared servers.
- **The link is a secret.** Someone who has it could send false alerts, or add files to your SOS folder. If you use ntfy, they could also read your alerts. They cannot open your Drive. The setup guide explains how to replace it.
- **Alerts are not end-to-end encrypted.** Telegram or ntfy can technically read alert text and map links.
- **The person carrying the button should know what it does.** It records only after a press, and the screen says so. Don't use this to monitor anyone without their knowledge.

## Reporting a problem

For a security problem, use **Report a vulnerability** on the repository's Security tab if it is available. Never put a real key, token, alert channel, link, location or recording in a public issue.

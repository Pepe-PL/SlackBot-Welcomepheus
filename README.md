# Welcomepheus Slack Bot
Welcomer Slack Bot hosted at Hack Club Nest

## Slack test channel
You can add this bot to your own channel:

https://hackclub.slack.com/marketplace/A0CTHLFBG23-welcomepheus?settings=1

 but here is my slack channel where I tested this bot: 
 
 https://hackclub.enterprise.slack.com/archives/C0CTHUP48NB

## 2 Additional fetures
**1. Listening to messages - It checks to see if anyone has typed the secret word**
**2. Listening & responding to commands - It have custom slash command /greet-me**

## Hosting
This bot is hosted for free on Hack Club Nest, running on Debian but you can host your's on Vercel for example.

## What was it created for?
Overall, this project was created for Day 4 of the YSWS Advent Challenge, but I was late to submit it, so it'll go to Phantom.

## Screenshot
![Screenshot of bot's banner](https://cdn.hackclub.com/01a28d50-37e9-7326-b31a-7407872f7fe2/image.png)

## Development

### Requirements
- Node.js and npm
- Slack App

### Run locally
1. Install dependencies:
   - `npm ci`
2. Create a `.env` file in the project root and set:
   - `SLACK_BOT_TOKEN`
   - `SLACK_SIGNING_SECRET`
   - `CHANNEL_ID`
   - `PORT` (optional; defaults to `3000`)
3. Start the development server:
- `npm run dev

The bot runs an HTTP server. To receive Slack events and slash commands while developing locally, expose the local server using a tunnel and set the Slack app’s request URLs to the tunnel URL ending in `/slack/events`.

Use `npm run typecheck`, `npm run lint`, or `npm run build` to check the project.

Do not commit `.env` or share its secrets. It would be best to include it in `.gitignore`.

---

Made with 😀 by Pepe-PL
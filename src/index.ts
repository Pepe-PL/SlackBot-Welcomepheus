import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
app.event("member_joined_channel", async ({event, say}) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`Hi <@${event.user}>! Nice to see you on my channel!!!`)
    }
});

app.message(/secret word/i, async ({ say }) => {
    await say("A secret word has been detected! Congratulations! It doesn't get you anything, but you're probably happy about it now—and that was the whole point...");
});

app.command("/greet-me", async ({ command, ack, respond }) => {
    await ack();
    await respond(`Cześć <@${command.user_id}>!`);
});
await app.start(process.env.PORT || 3000);

app.logger.info('Your Slack bot is running!');
})();
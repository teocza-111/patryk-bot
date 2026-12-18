import { App } from "@slack/bolt";
import { config } from "dotenv";
import { fileURLToPath } from "node:url";

config({ path: fileURLToPath(new URL(".env", import.meta.url)) });

const signingSecret = process.env.SLACK_SIGNING_SECRET;
const token = process.env.SLACK_BOT_TOKEN;

if (!signingSecret || !token) {
  throw new Error(
    "Missing environment variables",
  );
}

const app = new App({ token, signingSecret });

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome to the channel, <@${event.user}>!`)
        }
    });

    app.message('where is Patryk?' , async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say (`Here <@${event.user}>!`)
        }
    });

    app.message('upvote' , async ({ event, say, client }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await client.reactions.add({
                name: 'upvote',
                channel: event.channel,
                timestamp: event.ts
            });
        }
    });

    await app.start(process.env.PORT || 3000);

     app.logger.info("Your slack bot is running!");
})();
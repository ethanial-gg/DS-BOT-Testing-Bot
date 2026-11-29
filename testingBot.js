
require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds
    ]
});

client.once('clientReady', () => {
    console.log(`Logged in as ${client.user.tag}!`);
});

const token = process.env.BOT_TOKEN;

if (!token) {
    console.error('BOT_TOKEN is missing from your .env file!');
    process.exit(1);
}

client.login(token);

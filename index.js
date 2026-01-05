const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const TOKEN = process.env.TOKEN;


let botActive = false;

client.once("ready", () => {
    console.log(`🟢 Deletetor is online as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;

    if (message.content === "!deletetor on") {
        botActive = true;
        return message.reply("✅ Deletetor activated!");
    }
if (message.content === "!deletetor off") {
    botActive = false;
    return message.reply("🔴 Deletetor deactivated!");
}


    if (message.content === "!deletetor delete") {
        if (!botActive) {
            return message.reply("❌ Use `!deletetor on` first.");
        }

        if (!message.member.permissions.has("ManageMessages")) {
            return message.reply("❌ You need Manage Messages permission.");
        }

        try {
            const messages = await message.channel.messages.fetch({ limit: 100 });
            await message.channel.bulkDelete(messages, true);
            message.channel.send("🧹 100 messages deleted!");
        } catch (error) {
            console.error(error);
            message.reply("⚠️ Messages older than 14 days cannot be deleted.");
        }
    }
});

client.login(TOKEN);

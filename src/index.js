require("dotenv").config();

const fs = require("fs");
const path = require("path");

const {
    Client,
    GatewayIntentBits,
    Collection
} = require("discord.js");

const client = new Client({
    intents: [GatewayIntentBits.Guilds],
});

client.commands = new Collection();

// Load Commands
const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs
    .readdirSync(commandsPath)
    .filter(file => file.endsWith(".js"));

for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);

    if ("data" in command && "execute" in command) {
        client.commands.set(command.data.name, command);
    } else {
        console.warn(`[WARNING] ${file} is missing "data" or "execute".`);
    }
}

const startReminderJob = require("./jobs/reminderJob");
const startHealthServer = require("./healthServer");

client.once("clientReady", () => {

    console.log(`✅ Logged in as ${client.user.tag}`);

    startReminderJob(client);

});

client.on("interactionCreate", async interaction => {

    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);

    if (!command) return;

    try {

        await command.execute(interaction);

    } catch (error) {

        console.error(error);

        if (interaction.deferred || interaction.replied) {

            await interaction.editReply({
                content: "❌ Something went wrong."
            });

        } else {

            await interaction.reply({
                content: "❌ Something went wrong.",
                ephemeral: true
            });

        }

    }

});

// Start the health-check HTTP server before logging in so Render's port
// binding requirement is met immediately while the bot connects.
startHealthServer();

client.login(process.env.DISCORD_TOKEN);
const { SlashCommandBuilder } = require("discord.js");

const { getUpcomingContests } = require("../services/clist");
const { createContestEmbed } = require("../utils/embedBuilder");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("upcoming")
        .setDescription("Shows the next upcoming coding contests"),

    async execute(interaction) {

        await interaction.deferReply();

        const contests = await getUpcomingContests(5);

        if (contests.length === 0) {
            return interaction.editReply({
                content: "❌ No upcoming contests found."
            });
        }

        const embeds = contests.map(createContestEmbed);

        await interaction.editReply({
            embeds
        });
    }
};
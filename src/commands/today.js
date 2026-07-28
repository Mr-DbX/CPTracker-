const { SlashCommandBuilder } = require("discord.js");

const { fetchContests } = require("../services/clist");
const { filterToday } = require("../utils/contestFilters");
const { createContestEmbed } = require("../utils/embedBuilder");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("today")
        .setDescription("Shows today's contests"),

    async execute(interaction) {
        await interaction.deferReply();

        const contests = await fetchContests();
        const todayContests = filterToday(contests);

        if (todayContests.length === 0) {
            return interaction.editReply("🎉 No contests today!");
        }

        const embeds = todayContests.map(createContestEmbed);

        await interaction.editReply({
            embeds
        });
    }
};
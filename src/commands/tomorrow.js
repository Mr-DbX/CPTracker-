const { SlashCommandBuilder } = require("discord.js");

const { fetchContests } = require("../services/clist");
const { filterTomorrow } = require("../utils/contestFilters");
const { createContestEmbed } = require("../utils/embedBuilder");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("tomorrow")
        .setDescription("Shows tomorrow's contests"),

    async execute(interaction) {

        await interaction.deferReply();

        const contests = await fetchContests();
        const tomorrowContests = filterTomorrow(contests);

        if (tomorrowContests.length === 0) {
            return interaction.editReply("🎉 No contests tomorrow!");
        }

        const embeds = tomorrowContests.map(createContestEmbed);

        await interaction.editReply({
            embeds
        });
    }
};
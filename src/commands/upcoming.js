const { getUpcomingContests } = require("../services/clist");
const { createContestEmbed } = require("../utils/embedBuilder");

module.exports = {
    name: "upcoming",

    async execute(interaction) {

        await interaction.deferReply();

        const contests = await getUpcomingContests(5);

        if (contests.length === 0) {
            return interaction.editReply({
                content: "❌ No upcoming contests found."
            });
        }

        const embeds = contests.map(contest =>
            createContestEmbed(contest)
        );

        await interaction.editReply({
            embeds
        });
    }
};
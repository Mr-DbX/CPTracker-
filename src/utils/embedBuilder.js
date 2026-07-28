const { EmbedBuilder } = require("discord.js");
const PLATFORM_INFO = require("./platformInfo");

function formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours === 0) return `${minutes}m`;
    if (minutes === 0) return `${hours}h`;

    return `${hours}h ${minutes}m`;
}

function shortenTitle(title, max = 70) {
    if (title.length <= max) return title;
    return title.substring(0, max) + "...";
}

function createContestEmbed(contest) {

    const platform =
        PLATFORM_INFO[contest.platform] || {
            name: contest.platform,
            color: 0x5865F2,
            logo: null
        };

    const unix = Math.floor(new Date(contest.start).getTime() / 1000);

    const embed = new EmbedBuilder()
        .setColor(platform.color)
        .setAuthor({
            name: platform.name,
            iconURL: platform.logo || undefined
        })
        .setTitle(shortenTitle(contest.name))
        .setURL(contest.url)
        .setDescription(
`<t:${unix}:F>

**Starts:** <t:${unix}:R>
**Duration:** ${formatDuration(contest.duration)}`
        );

    return embed;
}

module.exports = {
    createContestEmbed
};
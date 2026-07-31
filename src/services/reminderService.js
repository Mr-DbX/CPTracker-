const { fetchContests } = require("./clist");
const { createContestEmbed } = require("../utils/embedBuilder");
const sentReminders = require("../data/sentReminders");

const TWELVE_HOURS = 12 * 60 * 60 * 1000;
const THIRTY_MINUTES = 30 * 60 * 1000;
const ONE_MINUTE = 60 * 1000;

function shouldSend(timeLeft, target) {
    return timeLeft <= target && timeLeft > target - ONE_MINUTE;
}

async function sendReminder(channel, contest, type) {

    const embed = createContestEmbed(contest);

    let content = "";

    switch (type) {

        case "12h":
            content =
                `🔔 **Contest Reminder**\n` +
                `**${contest.name}** starts in **12 hours!**`;
            break;

        case "30m":
            content =
                `⏰ **Contest Reminder**\n` +
                `**${contest.name}** starts in **30 minutes!**`;
            break;

        case "start":
            content =
                `🚀 **Contest Started!**\n` +
                `**${contest.name}** is live now.\n` +
                `Good luck everyone! 🍀`;
            break;

        default:
            return;
    }

   await channel.send({
    content: `<@&${process.env.PING_ROLE_ID}>\n${content}`,
    embeds: [embed]
});

}

async function checkReminders(client) {

    const channel = await client.channels.fetch(
        process.env.REMINDER_CHANNEL_ID
    );

    if (!channel) {
        console.log("Reminder channel not found.");
        return;
    }

    const contests = await fetchContests();

    console.log("Checking reminders...");
    console.log("Contests found:", contests.length);

    const now = Date.now();

    for (const contest of contests) {

        const start = new Date(contest.start).getTime();
        const timeLeft = start - now;

        const contestId = contest.id;

        const reminders = [
            {
                key: `${contestId}_12h`,
                type: "12h",
                target: TWELVE_HOURS
            },
            {
                key: `${contestId}_30m`,
                type: "30m",
                target: THIRTY_MINUTES
            },
            {
                key: `${contestId}_start`,
                type: "start",
                target: 0
            }
        ];

        for (const reminder of reminders) {

            if (sentReminders.has(reminder.key))
                continue;

            let send = false;

            if (reminder.type === "start") {

                send =
                    timeLeft <= 0 &&
                    timeLeft > -ONE_MINUTE;

            } else {

                send = shouldSend(
                    timeLeft,
                    reminder.target
                );

            }

            if (!send)
                continue;

            try {

                await sendReminder(
                    channel,
                    contest,
                    reminder.type
                );

                sentReminders.add(reminder.key);

                console.log(
                    `✅ Sent ${reminder.type} reminder for ${contest.name}`
                );

            } catch (err) {

                console.error(err);

            }

        }

        // Cleanup old reminders after contest is over
        if (timeLeft < -60 * 60 * 1000) {

            sentReminders.delete(`${contestId}_12h`);
            sentReminders.delete(`${contestId}_30m`);
            sentReminders.delete(`${contestId}_start`);

        }

    }

}

module.exports = {
    checkReminders
};
const cron = require("node-cron");
const { checkReminders } = require("../services/reminderService");

module.exports = (client) => {

    console.log("✅ Reminder scheduler started.");

    // Runs every minute
    cron.schedule("* * * * *", async () => {

        console.log("Checking reminders...");

        try {

            await checkReminders(client);

        } catch (err) {

            console.error("Reminder Job Error:", err);

        }

    });

};
const axios = require("axios");

const BASE_URL = "https://clist.by/api/v4/contest/";

async function getUpcomingContests(limit = 10) {
    try {
        const response = await axios.get(BASE_URL, {
            params: {
                username: process.env.USER_NAME,
                api_key: process.env.API_KEY,
                order_by: "start",
                start__gte: new Date().toISOString(),
                limit
            }
        });

        // Convert Clist's raw response into our own clean format
        return response.data.objects.map(contest => ({
            name: contest.event,
            platform: contest.resource,
            start: contest.start,
            end: contest.end,
            duration: contest.duration,
            url: contest.href
        }));
    } catch (error) {
        console.error(error.response?.data || error.message);
        return [];
    }
}

module.exports = {
    getUpcomingContests
};
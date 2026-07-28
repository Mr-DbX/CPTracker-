const axios = require("axios");

const BASE_URL = "https://clist.by/api/v4/contest/";

const ALLOWED_PLATFORMS = [
    "codeforces.com",
    "codechef.com",
    "atcoder.jp",
    "leetcode.com",
    "hackerrank.com",
    "hackerearth.com",
    "topcoder.com"
];

async function getUpcomingContests(limit = 5) {
    try {
        const response = await axios.get(BASE_URL, {
            params: {
                username: process.env.USER_NAME,
                api_key: process.env.API_KEY,
                order_by: "start",
                start__gte: new Date().toISOString(),
                limit: 50 // Fetch more contests first
            }
        });

        const contests = response.data.objects
            .filter(contest =>
                ALLOWED_PLATFORMS.includes(contest.resource)
            )
            .slice(0, limit)
            .map(contest => ({
                name: contest.event,
                platform: contest.resource,
                start: contest.start,
                end: contest.end,
                duration: contest.duration,
                url: contest.href
            }));

        return contests;

    } catch (error) {
        console.error(error.response?.data || error.message);
        return [];
    }
}

module.exports = {
    getUpcomingContests
};
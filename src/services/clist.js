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

async function fetchContests() {
    try {
        const response = await axios.get(BASE_URL, {
            params: {
                username: process.env.USER_NAME,
                api_key: process.env.API_KEY,
                start__gte: new Date().toISOString(),
                order_by: "start"
            }
        });

        return response.data.objects
            .filter(contest =>
                ALLOWED_PLATFORMS.includes(contest.resource)
            )
            .map(contest => ({
                id: contest.id,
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

async function getUpcomingContests(limit = 5) {
    const contests = await fetchContests();
    return contests.slice(0, limit);
}

module.exports = {
    fetchContests,
    getUpcomingContests
};
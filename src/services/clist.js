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
            return [
  {
    id: 1,
    name: "TEST CONTEST",
    platform: "codeforces.com",
    start: new Date(Date.now() + 2 * 60 * 1000).toISOString(),
    end: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    duration: 7200,
    url: "https://codeforces.com"
  }
];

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
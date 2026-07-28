function isSameDate(date1, date2) {
    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    );
}

function filterToday(contests) {
    const today = new Date();

    return contests.filter(contest =>
        isSameDate(new Date(contest.start), today)
    );
}

function filterTomorrow(contests) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    return contests.filter(contest =>
        isSameDate(new Date(contest.start), tomorrow)
    );
}

function filterByPlatform(contests, platform) {
    return contests.filter(contest =>
        contest.platform === platform
    );
}

module.exports = {
    filterToday,
    filterTomorrow,
    filterByPlatform
};
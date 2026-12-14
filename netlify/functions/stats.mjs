// Live LeetCode stats (server-side, because LeetCode blocks direct browser requests).
const USER = "hasan_rana";
const QUERY = `query u($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}}userCalendar{streak}}userContestRanking(username:$u){rating}}`;

export const handler = async () => {
  try {
    const r = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({ query: QUERY, variables: { u: USER } }),
    });
    const d = (await r.json()).data;
    const all = d?.matchedUser?.submitStatsGlobal?.acSubmissionNum?.find((x) => x.difficulty === "All");
    const rating = d?.userContestRanking?.rating;
    const body = {
      leetcode: {
        solved: all?.count ?? null,
        rating: rating ? Math.round(rating) : null,
        streak: d?.matchedUser?.userCalendar?.streak ?? null,
      },
    };
    return { statusCode: 200, headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=900, s-maxage=1800" }, body: JSON.stringify(body) };
  } catch {
    return { statusCode: 502, body: "{}" };
  }
};

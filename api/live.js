// Fresh live.json for the app (12 Dec 2026). raw.githubusercontent caches ~5 min and the GitHub API allows
// only 60 requests/hour per visitor, so live scores could lag 5–10 min. Here we read the newest live-data
// commit via git's info/refs (no API quota), fetch live.json by that commit (immutable URL = never stale)
// and let Vercel's CDN share the answer for 15 s.
const REPO = "tinerc2-jpg/My-Sports-Hub";
let memo = { sha: "", body: "", ts: 0 };

async function latestSha() {
  const r = await fetch(`https://github.com/${REPO}.git/info/refs?service=git-upload-pack`, { headers: { "User-Agent": "git/2.40" } });
  if (!r.ok) throw new Error("info/refs " + r.status);
  const m = (await r.text()).match(/([0-9a-f]{40}) refs\/heads\/live-data/);
  if (!m) throw new Error("live-data ref mangler");
  return m[1];
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    if (!memo.body || Date.now() - memo.ts > 10e3) {
      const sha = await latestSha();
      if (sha !== memo.sha) {
        const r = await fetch(`https://raw.githubusercontent.com/${REPO}/${sha}/live.json`);
        if (!r.ok) throw new Error("live.json " + r.status);
        memo = { sha, body: await r.text(), ts: Date.now() };
      } else memo.ts = Date.now();
    }
    res.setHeader("Cache-Control", "public, s-maxage=15, stale-while-revalidate=30");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.status(200).send(memo.body);
  } catch (e) {
    console.error(e);
    if (memo.body) { res.setHeader("Content-Type", "application/json; charset=utf-8"); return res.status(200).send(memo.body); }
    res.status(502).json({ error: e.message || "Kunne ikke hente live-data." });
  }
}

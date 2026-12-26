/* The real member and online numbers for the home page. Discord does not answer visitors' browsers,
   so this runs on Vercel and asks for them. The answer is kept for two minutes. No keys are needed.
   If the invite in social.js changes, change it here too. */
const INVITE = "sHyBUnuxp3";

module.exports = async function (req, res) {
  let out = { members: null, online: null }, keep = 30;
  try {
    const r = await fetch("https://discord.com/api/v10/invites/" + INVITE + "?with_counts=true", { signal: AbortSignal.timeout(6000) });
    if (r.ok) {
      const j = await r.json();
      if (j.approximate_member_count > 0) { out = { members: j.approximate_member_count, online: j.approximate_presence_count || 0 }; keep = 120; }
    }
  } catch (e) { /* the page then shows only the join button */ }
  res.setHeader("Cache-Control", "public, s-maxage=" + keep + ", stale-while-revalidate=600");
  res.status(200).json(out);
};

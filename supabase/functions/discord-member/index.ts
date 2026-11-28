// Supabase Edge Function: checks the signed-in user's Discord roles with your bot and records the result.
// Secrets needed (Supabase > Edge Functions > Secrets):
//   DISCORD_BOT_TOKEN   the bot token from the Discord developer portal
//   DISCORD_GUILD_ID    your server's ID
//   DISCORD_ROLE_MAP    role ids from lowest to highest tier, e.g.  111:foundations,222:live,333:one-to-one
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const jwt = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data, error } = await admin.auth.getUser(jwt);
    if (error || !data.user) return json({ error: "not_signed_in" }, 401);
    const user = data.user;

    const ident = (user.identities || []).find((i: any) => i.provider === "discord");
    if (!ident) return json({ is_member: false, reason: "no_discord" });
    const d: any = ident.identity_data || {};
    const discordId: string = String(d.provider_id || d.sub || ident.id);
    const name: string = d.custom_claims?.global_name || d.full_name || d.name || d.user_name || "Member";

    const guild = Deno.env.get("DISCORD_GUILD_ID")!, bot = Deno.env.get("DISCORD_BOT_TOKEN")!;
    const map = (Deno.env.get("DISCORD_ROLE_MAP") || "").split(",").map((x) => x.trim()).filter(Boolean)
      .map((x) => { const [id, tier] = x.split(":"); return { id: id.trim(), tier: (tier || "member").trim() }; });

    const r = await fetch(`https://discord.com/api/v10/guilds/${guild}/members/${discordId}`, {
      headers: { Authorization: `Bot ${bot}` },
    });
    let isMember = false, tier: string | null = null, inServer = true;
    if (r.status === 404) inServer = false;
    else if (!r.ok) return json({ error: "discord_check_failed", status: r.status }, 502);
    else {
      const m = await r.json();
      const have: string[] = m.roles || [];
      for (const row of map) if (have.includes(row.id)) { isMember = true; tier = row.tier; } // last match = highest
    }

    await admin.from("members").upsert({
      user_id: user.id, discord_id: discordId, discord_name: name, tier, is_member: isMember, checked_at: new Date().toISOString(),
    });
    return json({ is_member: isMember, tier, name, in_server: inServer });
  } catch (e) {
    return json({ error: "server_error", detail: String(e) }, 500);
  }
});

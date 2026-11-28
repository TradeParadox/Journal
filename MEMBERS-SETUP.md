# Member login with Discord roles: setup (about 20 minutes, once)

How it works: a visitor presses "Continue with Discord" on members.html. Supabase signs them in, then the `discord-member`
function asks your Discord bot which roles they have in your server. If they hold a member role they get in, and the
lessons stored in the `member_content` table become readable for them (the database itself enforces this).

## 1. Discord application
1. discord.com/developers/applications > New Application (name it "Sreejith Trade Paradox").
2. OAuth2 > copy the **Client ID** and **Client Secret**.
3. OAuth2 > Redirects > add: `https://iefeuxfbzfbdsskksuuk.supabase.co/auth/v1/callback`
4. Bot tab > Reset Token > copy the **Bot token** (keep it secret, never put it in the website files).
5. Invite the bot: OAuth2 > URL Generator > tick `bot` only (no permissions needed) > open the link > choose your server.
6. In Discord: Server Settings > Roles. The bot's role can sit anywhere. Turn on Developer Mode (User Settings > Advanced),
   then right-click each member role > Copy Role ID. Right-click the server icon > Copy Server ID.

## 2. Supabase
1. Authentication > Providers > Discord > enable, paste Client ID and Client Secret > Save.
2. Authentication > URL Configuration > add your site and `https://YOUR-SITE.vercel.app/members.html` to Redirect URLs.
3. SQL Editor > paste everything from `members.sql` > Run.
4. Edge Functions > Create a new function named exactly `discord-member` > paste `supabase/functions/discord-member/index.ts` > Deploy.
5. Edge Functions > Secrets (or Manage secrets) > add:
   - `DISCORD_BOT_TOKEN` = the bot token
   - `DISCORD_GUILD_ID` = the server ID
   - `DISCORD_ROLE_MAP` = role IDs from lowest to highest tier, for example `111111:foundations,222222:live,333333:one-to-one`
     (use only one entry such as `111111:member` if you have a single member role)

## 3. Add lessons
Table Editor > member_content > Insert row: title, description, url (a YouTube unlisted link, Notion page, Drive file...), kind, tier.

## 4. Discord link on the site
Put your permanent invite link in `social.js` (`discord: "https://discord.gg/..."`) so it shows in Contact and on the "not a member yet" screen.

Notes
- Access is re-checked every time someone opens members.html. Removing a role removes access the next time they visit.
- Tiers: edit `tier_rank` in members.sql if you rename them.
- The journal and backtester are unchanged and still use email or Google login.

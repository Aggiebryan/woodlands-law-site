# Blog editor

Open https://woodlands.law/admin/blog and sign in with your firm Microsoft account. Cloudflare Access verifies the email; the Worker also verifies the signed session and allows only addresses ending in @woodlands.law.

Choose **New article**, enter the title, and write. The toolbar has paragraph styles, fonts, font sizes, bold, italic, underline, strikethrough, text color, highlight, alignment, lists, quotations, links, photos, YouTube videos, and tables. Text pasted from Word or a web page keeps its bold, lists, links, and headings, and takes on the website's own font and size.

The **Main photo** appears at the top of the article and in the article list. Use **Photo** in the toolbar, or drag photos in, to place photos within the text. Click a photo to change its size, position, or description, or to swap or remove it. Photos of any normal size work: the editor shrinks each one to under 1 MB and removes hidden details such as location before uploading. iPhone HEIC photos must be exported as JPEG first unless the browser can open them.

**Save draft** keeps the article private. When editing a published article, saving a draft leaves the current published version unchanged. **Preview** shows the finished article. **Publish**, then **Yes, publish**, makes the saved version visible immediately. The date shown is a display date, not a publication schedule. **Take off the website** removes an article from the public blog and keeps it as a draft. Article addresses stay unchanged after the first save to preserve links. The editor rejects conflicting saves from another session rather than overwriting them.

The recovered WordPress export contains 83 posts and 81 locally stored media files. It is a historical export, not a new legal review of those articles. Existing `/wp/` article links remain supported; `/blog/` links also work. Events use the recovered event export. New and edited posts and uploaded images are stored in the Cloudflare D1 database `woodlands-law-blog`. Routine website rebuilds preserve them.

## Hosting configuration

The repository build produces the static site and the Worker. `wrangler.jsonc` binds static assets and the D1 database. The additive SQL migration is in `migrations/0001_blog.sql`; it must run once against production before editing is enabled.

Cloudflare Access must protect both `woodlands.law/admin/*` and `www.woodlands.law/admin/*`, along with the matching `/api/blog/admin*` paths. Use an Allow policy with **Emails ending in** `woodlands.law`, Microsoft Entra ID sign-in, and a six-hour session. Keep `woodlands.law/admin/blog` as the application's first address: after a sign-out, Access returns people to the first address, and a wildcard there leads to a missing page. Set `ACCESS_TEAM_DOMAIN` to the account's actual `TEAM.cloudflareaccess.com` hostname and `ACCESS_AUD` to that application's audience. These identifiers are not passwords. If either identifier is absent, editor requests are denied. Public posts and other website pages continue to work. Direct Worker URLs also require a verified Access assertion to edit.

Run `npm run build`, `npm run test:blog`, and `npx tsc --noEmit -p tsconfig.app.json` before publishing code. The tests use isolated SQLite storage and temporary signing keys, never the production database. Cloudflare's D1 Time Travel provides recovery within the account's retention period; the original content and media export remains tracked in GitHub.

The production Access application is **Woodlands Law Blog Editor**, ID `ad1a823a-be07-41ad-89ca-0b23099d9af6`. Its Allow policy is **Woodlands Law staff**, restricted to `@woodlands.law` addresses, and its only login method is **Microsoft Entra ID**. If Entra sign-in ever stops working, an administrator can turn **One-time PIN** back on in the application's login methods. Entra uses the single-tenant app registration **Woodlands Law Blog Editor (Cloudflare)**, client ID `b9a197a6-842d-4f82-ad0c-6491791dcfa2`. Its client secret expires on the date shown under **Certificates & secrets** in Entra. Before then, create a new secret there and paste it into Cloudflare under **Zero Trust > Integrations > Identity providers > Microsoft Entra ID**, or Entra sign-in will stop working. The older Entra app named **Cloudflare Access** belongs to a different Cloudflare team and is not used here. The actual team hostname and application audience are recorded in `wrangler.jsonc` and in the Worker's production runtime variables. If the Access application is replaced, update both values before deploying.

## Events

Open the **Events** tab and choose **New event**, or select an existing event. Enter the title, first day, and description, and add a photo. The description has the same toolbar as articles. The last day (for an event of several days), start and end times, location, and registration link are optional. Times use Central Time.

Drafts, preview, publishing, and taking an event off the website work as they do for articles. Upcoming events appear on the News & Events page in date order. An event stays upcoming through its last day, then appears under Past Events. Unsaved changes remain open when switching tabs; leaving the page warns about them.

Events are stored in the D1 `event_entries` table. Apply the additive migration `migrations/0002_events.sql` before deploying event editing. Existing WordPress event addresses and photos remain available.

## Newsletter

The newsletter box on the News & Events, blog, and event pages saves each address in the D1 `newsletter_subscribers` table. Open the **Newsletter** tab in the editor to see the list. **Download spreadsheet** saves a CSV file of everyone currently on the list, ready to import into a newsletter service. **Remove** takes someone off the list and out of the download, and keeps a record that they were removed. **Put back** reverses it. Someone who signs up again on the website goes back on the list.

The site does not send a confirmation email, so an address is not proof that its owner signed up. The public address `/api/newsletter/subscribe` only accepts sign-ups. The list and the download are under `/api/blog/admin/newsletter`, which requires a verified @woodlands.law sign-in. Sign-ups are limited to five a minute from one visitor (`NEWSLETTER_LIMIT` in `wrangler.jsonc`).

Apply the additive migration `migrations/0003_newsletter.sql` before deploying. Until it is applied, visitors are told that their address could not be saved. The form is disabled on the staging site.

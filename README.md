# FARLINE Creative

Website for FARLINE Creative, an independent creative studio in Bantham, South Devon.

- Live site: farlinecreative.com (not live yet: Cloudflare is not connected until we decide to launch)
- Hosting: Cloudflare Pages, published automatically from this repository once connected
- Contact: hello@farlinecreative.com

Keep this repository to website files only. Plans, client notes and anything private belong elsewhere.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `services.html` | Services: the four packages and standalone photography |
| `how-we-work.html` | How we work |
| `work.html` | Work: case studies |
| `about.html` | About Sarah |
| `fireside-sessions.html` | Fireside Sessions |
| `contact.html` | Contact |
| `privacy.html` | Privacy notice (UK GDPR), linked from the form and every footer |
| `cookies.html` | Cookie policy: no tracking cookies; cookieless visitor statistics |
| `404.html` | Shown for addresses that don't exist |

Shared styles are in `css/site.css`; the enquiry form's checks and sending are in `js/enquiry.js`. Fonts (Jost and Syncopate) are hosted in `fonts/` rather than loaded from Google, with their licences.

## Photographs

Save photos in `images/` with these names and they appear on the page automatically. Until a file exists, the preview shows a dashed placeholder in its place.

| File | Where it appears | Shape |
| --- | --- | --- |
| `images/hero.jpg` | Home, under the headline | Wide landscape, about 2400 × 1029 px |
| `images/sarah.jpg` | About, portrait | Upright, about 1200 × 1500 px |
| `images/work/luscombe-maye-1.jpg` to `-3.jpg` | Work | Landscape, about 1500 × 1000 px |
| `images/work/life-space-1.jpg` to `-3.jpg` | Work | Landscape, about 1500 × 1000 px |
| `images/work/estate-1.jpg` to `-3.jpg` | Work | Landscape, about 1500 × 1000 px |

Keep each file under about 500 KB.

## Before launch

Everything still missing is marked on the pages with a dashed coral box (class `todo` or `todo-inline`). Search the files for `todo` to find them all. None may remain when the site goes live.

- [ ] Client names: permission for each name used (home page proof row, About, Work)
- [ ] Case studies: challenge, insight and one result in numbers for each
- [ ] Photography half-day rate (Services)
- [ ] Photographs (see the table above)
- [ ] Fireside Sessions page: live at launch, or later
- [ ] Enquiry form: create a free Formspree form that delivers to Sarah's business inbox and put its address in `data-endpoint` on the form in `contact.html` (until then, Send shows the thank-you message without sending)
- [ ] Privacy notice: Sarah checks every section, fills the business structure, postal address and ICO registration number, and confirms the retention periods suit her
- [ ] Pay the ICO data protection fee (most sole traders and small businesses must, unless exempt)
- [ ] Formspree: accept its data processing terms and confirm its safeguards for UK data before connecting
- [ ] Confirm the reply time stated on Contact (two working days)
- [ ] hello@farlinecreative.com receiving email
- [ ] Remove every `todo` box
- [ ] Connect Cloudflare Pages to this repository and add farlinecreative.com
- [ ] Turn on Cloudflare Web Analytics for the Pages project (Manage > Web Analytics > Enable); it adds its own snippet, no code change needed
- [ ] Verify the domain in Google Search Console and submit sitemap.xml

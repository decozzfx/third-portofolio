# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output, plain CSS, near-zero client JS). Chosen by the owner on 2026-11-26 to replace Next.js 15 + Chakra UI during the redesign. Interactive pieces (hero chat demo, scroll-driven process section) are small vanilla scripts, not framework islands.

## Users

- **Primary: Indonesian small/medium business owners (UMKM).** Non-technical. Typical past clients: a multi-outlet laundry, a distribution business, a voucher/top-up store, an Excel template marketplace. They want to know, in seconds, whether this person can build the thing their business needs and whether he can be trusted with their money.
- **Secondary: recruiters.** Served by `/cv` (PDF) linked from the footer, not by the landing page.

## Product Purpose

Service site for **Decoz** (tagline "Solusi digital untuk usaha", chosen 2026-11-27; "IT Solution" rejected as too narrow) (founded by Moch Fathurrozi, "Ozi", never "Fathur"), based in Semarang. Success = a business owner opens a WhatsApp chat to discuss a project.

## Positioning

A small team that builds the whole thing end to end in-house and works directly with the owner, no middlemen (owner switched from solo "aku" to team "kami" on 2026-11-27). The client sees a working prototype before committing any money: the prototype is FREE (confirmed by owner 2026-11-26) and comes before the deal and the DP.

**Live angle (owner idea, approved and on the site 2026-11-27):** "aplikasi yang sesuai kebutuhan dan alur bisnismu". Ready-made apps force the business into their flow and don't fit complicated or unusual operations; we build around the client's own process. It appears in the hero sub-lead, the services lede, and a "Aplikasi jadi vs dibikinin sesuai alurmu" comparison that is its own section (`src/components/jasa/Perbandingan.astro`, between Layanan and Alur, on a full-bleed teal band), comparing subscription plan tiers against "tanpa paket". Honesty rules still apply: no competitor prices or numbers, no brand names, and the cost row says only "aplikasinya bayar sekali" plus the real hosting terms (server free for 6 months, then a monthly server fee announced beforehand).

## Operating Context

Real working process (confirmed by the owner):

1. Client chats on WhatsApp.
2. Talk through the needs.
3. Prototype is shown **before** the deal / DP, and it is **free**.
4. Deal + DP.
5. Build, with progress updates every 3–7 working days.
6. Trial together before handover: tested until stable, migration from the old system (free), adjustments until the client is comfortable.
7. Handover.
8. Warranty: 3 months after handover for every project (owner, 2026-12-08). Covers bug fixes, keeping the app online, how-to help over WhatsApp, small adjustments; new features outside the deal are paid separately.

Primary contact: WhatsApp `6282322789429`. Secondary: email decozzfx@gmail.com. LinkedIn: linkedin.com/in/decozzfx.

## Capabilities and Constraints

- Services offered on the landing: business website / online store; POS & internal systems; dashboards & AI automation.
- Landing copy is Bahasa Indonesia only, casual-professional; the business speaks as "kami" (since 2026-11-27; never "aku"/"saya"), the WhatsApp persona is "Tim Decoz", visitor prefills start "Halo kak,", the visitor is "kamu", no tech jargon (no framework names, no "fullstack engineer", no "digital experiences").
- Prices (owner, 2026-11-26): overall "mulai Rp190rb" (hero, Layanan header, FAQ). Per service: website mulai Rp190rb (landing 1 halaman + tombol WA), toko online + bayar QRIS mulai Rp1,5jt; aplikasi kasir mulai Rp1,5jt (1 outlet, kasir + struk); dashboard & otomatisasi AI mulai Rp2,9jt. Hosting: gratis biaya server 6 bulan pertama, gratis domain selamanya — the free domain is a subdomain of the owner's domain (e.g. namausahamu.decoz.top); clients can't request their own domain name under the free offer.
- URLs that must keep working: `/works/<slug>`, `/cv`, `/CV - Moch Fathurrozi.pdf`.
- WhatsApp clicks must be measurable (analytics to be added; links carry `data-track="wa-click"`).
- Terms (owner, 2026-11-26): payment in 3 stages — DP 30% at deal, 40% mid-build, 30% at handover; 3 revisions per build stage; source code is NOT included in the price (sold separately), client gets the running app + admin account + guide; after the 6 free server months the client either pays a monthly server fee (notified beforehand) or moves to their own server with help. Terms page: /syarat-ketentuan, linked from the footer.
- **Open / undecided:** cancellation/refund rules (site says: agreed per project before DP); analytics provider. No `[draft]`/`[cek]` placeholder chips on the live site (owner, 2026-11-27).

## Brand Commitments

- Names: brand "Decoz" with tagline "Solusi digital untuk usaha" (future legal entity name, if any: "Decoz Solusi Digital"), WhatsApp persona "Tim Decoz"; founder "Moch Fathurrozi" / "Ozi" (never "Fathur") appears only on /cv; wordmark "decoz".
- The owner rejected photo-heavy, attraction-heavy portfolio styles (tobiadonadon.com, 2026-11-26): "kurang menonjolkan hasil, orang Indonesia gak suka". He likes fibery.com's calm warm ground, handwritten annotations, and motion that explains rather than decorates.
- Motion is allowed only when it explains something (e.g. the chat-to-prototype flow). No shaders, 3D, custom cursors, marquees, or decorative loops — except the owner-requested partner strip (2026-11-27): a slow continuous loop of partner names under the hero, paused on hover, static under reduced motion. Owner-pinned exception (2026-11-26): the hero's app screenshots are an auto-advancing gallery of big cards (floating zero-gravity field was tried and dropped); each card links to its work detail. Owner request (2026-11-27): sections reveal on scroll and section titles get an in-view word rise + hand-drawn pen mark.

## Evidence on Hand

- Work data with real feature descriptions: `src/data/works.ts` (English descriptions; landing result lines are Indonesian sentences derived only from these).
- Real product screenshots: `public/images/works/<slug>/` (Laundry POS, Dasboraiku, Kurir Voucher, Pusat Excell are the lead four).
- Client/employer names usable as a trust line (shown as "Partner & klien"): Ismaya Group, PT Infosis (owner replaced "CIMB Junior" with "PT Infosis" on 2026-11-27), Kominfo projects (via PT Javan), Veritask, Solum Clinic, Maha-Job, Kurir Pulsa.
- Experience: 4+ years; hero states it as "4+ tahun sebagai Product Engineer". Client names live in a separate strip below the hero, not in the hero.
- **Absent — do not fabricate:** testimonials, star ratings or review scores (owner chose a wordless badge "Trusted · Fast delivery · Happy clients" on 2026-11-26 until real reviews with a source exist), conversion/outcome metrics, client logos, a personal photo for the "Kenalan" section.

- Illustrations (stage 1.5): line-drawn characters sit on card edges and lean into the content, decorative only (`alt=""`, `pointer-events: none`, hidden in print, mostly desktop-only). They are Open Peeps by Pablo Stanley (CC0) plus our own robot mascot; files in `public/images/illus/`.
- Accent palette chosen 2026-11-26: Terracotta #B9472A (hover #9A3B22) on warm cream, handwritten annotations in olive #4E5A2B; blue was rejected.

## Product Principles

1. Show the result first: real screens of real apps beat any claim.
2. One action: every path leads to a WhatsApp chat.
3. Remove doubt about money and process: prototype before DP, clear starting prices, update rhythm stated.
4. Plain Indonesian a shop owner understands on first read.
5. Fast on cheap Android phones over mobile data.

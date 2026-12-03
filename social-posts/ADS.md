# Campaign build sheet

Ads Manager build for the first paid campaign. Creatives live in
`social-posts/ads/`, rebuilt with `node scripts/make-ad-video.mjs` and
`node scripts/make-ad-creative.mjs`.

Rewritten 2026-12-02, after the boost flow was built and abandoned in favour
of Ads Manager. Everything below reflects what was actually settled in that
flow, not the earlier plan.

## Why Ads Manager over Boost

A rand buys the same delivery either way. The difference is control:

| | Boost | Ads Manager |
|---|---|---|
| Placements | chosen for you, **Audience Network included** | you pick, and can drop the junk |
| Breakdowns | reach and engagement | by age, region, placement, hour |
| Structure | one ad, one audience | ad sets you can compare side by side |
| Targeting | location, age, gender, broad interests | the above plus custom audiences and exclusions |

Audience Network is the main reason. It serves into third-party apps and
games, where a share of a small budget buys accidental taps from people who
were not looking at anything. On R300 that is perhaps R50--80 that never had a
chance of becoming a conversation.

---

## Which ad account

Two exist:

```
Roland Web Design     1708988760587028   <- use this one
Roland Van Tonder     1959459974402499   (personal, what the Boost flow defaulted to)
```

Use the **Roland Web Design** account. The Page, the pixel (3215680471959616)
and the ad account then all sit in the same business portfolio, which matters
the first time a website campaign needs to read pixel events. It needs its own
payment method before it can spend.

---

## Campaign

```
Buying type:      Auction
Objective:        Engagement
Campaign budget:  off  (set the budget at ad set level -- there is only one)
A/B test:         off
Special category: None
```

Engagement rather than Leads. Both can send people to WhatsApp, but Engagement
optimises for conversations started and is the cheaper, conventional choice for
a cold account with no conversion history.

## Ad set

```
Conversion location:  Messaging apps  ->  WhatsApp
WhatsApp number:      +27 64 070 3335
Performance goal:     Maximise number of conversations

Budget:     R60/day
Schedule:   Wed 2 Dec -- Sun 6 Dec 2026  (5 days, R300 total)
            Set an END DATE. "Run continuously" bills until you remember.

Locations:  Alberton  + 25 mi
            Midrand   + 25 mi
            "People living in or recently in this location"
Age:        27 -- 65+
Gender:     All
Languages:  leave blank
Detailed targeting:  EMPTY
Advantage+ audience / detailed targeting expansion:  OFF
```

**Two circles, not five.** Alberton +25 mi already contains Germiston,
Boksburg, Bedfordview, Benoni, Kempton Park, Sandton, Soweto and the Joburg
CBD. Midrand picks up the north. Adding those cities by name only overlaps.

**Turn off any "reach more people likely to respond" / location optimisation
toggle.** It shows the ad to people merely *interested in* those cities,
anywhere in the country, which silently undoes the geography.

**Leave interests empty.** At R60/day narrow targeting starves the algorithm.
Broad plus strong creative beats narrow plus weak creative at small budgets.

### Placements -- the reason for using Ads Manager at all

```
Manual placements:
  [x] Facebook Feed
  [x] Instagram Feed
  [ ] everything else -- and specifically NOT Audience Network
```

The creative is 4:5, built for feeds. Stories and Reels need the 9:16 assets,
which is a separate ad.

### Schedule note

Do **not** restrict to business hours. Small business owners look at websites
at 9pm and on Sundays, not at 11am. The WhatsApp greeting answers instantly
whatever the hour.

---

## Ad

```
Identity:    Roland Web Design Page + @rolandwebdesign.za
Ad setup:    Use existing post  ->  the bakkie post of 2 Dec 2026
Call to action:  Send WhatsApp Message
```

Using the existing post keeps whatever likes, comments and shares it earns.
Social proof accumulates on the post, not on the campaign, so every later
campaign should point at the same post rather than re-uploading the image.

**Creative (if rebuilding rather than using the post):**
`social-posts/ads/package-bakkie-still.png`

**Primary text**

```
You wouldn't buy a bakkie without driving it. You wouldn't sign a lease on a shop you'd only seen in photos.

So why does every web designer want a deposit before you've seen a single thing?

I do it the other way round. Tell me about your business and I'll build your website first - properly, not a template with your logo dropped on it. You see the whole thing, then you decide.

Websites from R5 000, with a fixed quote upfront. No open meter, no surprises.

Five live client sites, 5.0 on Google, and you deal with me directly from the first message to launch day.

WhatsApp 064 070 3335 and send me your current site if you have one.
```

**Headline:** `I build your website before you pay`
**Description:** `No deposit - Alberton, working anywhere`

### Message template

**Greeting** (what Roland's side opens with):

```
Thanks for getting in touch. Tell me what your business does, and send me your current website if you have one - I'll come back with what I'd build and a fixed price.
```

**Pre-filled message** (already typed in the customer's box):

```
Hi Roland, I saw your ad. I'd like a website for my business.
```

Fixed wording on purpose. A WhatsApp campaign bypasses the pixel entirely, so
this line is the only attribution there is -- every lead that opens with it came
from paid.

---

## Round two

Only after this one has run.

```
Ad set A:  package-bakkie  - Karam Motors - Alberton + Midrand
Ad set B:  phone-bakkie    - Bokkoms      - Cape Town + Durban
```

Same budget each, same campaign, directly comparable. B exists to answer one
question: does the local angle matter at all, or does the work travel? Bokkoms
in Paternoster is already proof it can.

Held back for later rounds: the apology hook (overlaps Filter), the filter hook
(opposite of bakkie -- one invites, one repels, which makes it a real test
rather than two shades of the same ad), and the price creative (better suited
to a website campaign, where the price qualifies before the click).

---

## What to judge it on

**WhatsApp conversations. Nothing else.**

Reach, likes and "engagements" are not the product. Events Manager will show
nothing useful either -- there is no website click in a WhatsApp ad.

After five days and R300, write down:

- How many chats opened
- How many were real businesses rather than time-wasters
- How many sent a website link
- How many are still talking a week later

Two serious conversations makes this a channel worth funding. Zero chats opened
means the creative or the audience is wrong. Chats that open and die means the
creative is fine and the follow-up is the problem.

---

## Run log

### Day 1 — Tue 2 Dec 2026, live from 10:00

Three WhatsApp enquiries by 07:00 Wednesday. Two seen:

| | Time | Account | Typed anything? |
|---|---|---|---|
| Enquiry 1 | 23:05 | Business, "Other business" | No |
| Enquiry 2 | 01:40 | Business, joined in last month | No |

**Every one sent the pre-filled message and nothing else.** That is the text we
wrote, already in their box — a single tap. Zero signal about intent either way.

**Delivery is landing late at night** (23:05, 01:40). Expected at R90/day: Meta
buys the cheapest inventory it can find and late-night scrollers are cheap.
Not a reason to edit the campaign mid-flight.

Replies handled from `WHATSAPP-REPLIES.md`. Score each day as:
messages → answered the 3 questions → quoted → paid.

---

## Resolved

**Price and offer mismatch — fixed 2 Dec.** The site said R3 500 and "free
homepage preview" while the ad said R5 000 and "I build it before you pay."
50 replacements across 11 files; site and ad now say the same thing. Essentials
care plan also went R450 → R650 the same day.

Careful: `adsSetup` and `adsPlans[0].price` in `content.ts` are both 3 500 and
are the **ads-management fee**, not the website price. They only looked like
the old number by coincidence. Leave them alone.

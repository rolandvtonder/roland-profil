# Campaign build sheet

Everything needed to build the first campaign in Ads Manager. Creatives are in
`social-posts/ads/`, rebuilt with `node scripts/make-ad-creative.mjs`.

## Ads Manager, not Boost

**Use Ads Manager.** Not because it costs more — it doesn't, a rand buys the
same delivery either way — but because of what it optimises for and how much
control you get.

| | Boost | Ads Manager |
|---|---|---|
| Targeting | age, gender, location, broad interests | the above, plus custom audiences, lookalikes, exclusions |
| Placements | chosen for you | you pick, and can drop the junk ones |
| Objective | limited goals, availability varies by region | full set, including **Messages** |
| A/B testing | not really | two ad sets, same budget, clean comparison |

The Boost button exists to be easy, and it optimises for whatever is cheapest
to deliver — which is usually engagement. You don't want cheap engagement. You
want a dealership owner in a WhatsApp chat.

One claim worth verifying yourself before you rely on it: several guides state
that a true Messages-objective ad qualifies for WhatsApp's 72-hour free
entry-point conversation window while a boosted post with a WhatsApp button
does not. That comes from agency blogs rather than Meta's own documentation,
so check current pricing before treating it as a reason on its own.

---

## Campaign settings

```
Objective:        Engagement  →  Messaging apps  →  WhatsApp
                  (Meta also labels this "Messages" in some accounts)
Conversion loc:   WhatsApp
Ad account:       Roland Web Design (1708988760587028)
Page:             Roland Web Design
```

### Ad set

```
Budget:     R50/day, 5 days  (R250 total, split across two ads)
Schedule:   start Monday, run to Friday — business owners decide on weekdays
Location:   Gauteng
            (add Cape Town + Durban only once Gauteng produces replies)
Age:        28–60
Gender:     All
Detailed targeting:   leave EMPTY
Advantage+ audience:  ON
Placements: Advantage+ (automatic)
```

**Leave the interest targeting empty.** At R50/day, narrow targeting starves
the algorithm — it has too few people to learn from and your cost per result
climbs. Broad plus good creative beats narrow plus weak creative at small
budgets, and your creative is now the strong part.

### Pre-filled first message

Meta lets you set the message that's already typed when the chat opens. **Do
not leave it blank** — an empty chat box makes people freeze and close it.

```
Hi Roland, I saw your ad. Can you take a look at my website?
```

It hands you something to react to. Reply with a real observation about their
site within a few minutes and you're past the pitch before it starts.

---

## Ad 1 — Bakkie

**Creative:** `ads/hook-bakkie-portrait.png`

**Primary text**

```
You wouldn't buy a bakkie without driving it. You wouldn't sign a lease on a shop you'd only seen in photos.

So why does every web designer want a deposit before you've seen a single thing?

I do it the other way round. Tell me about your business and I'll design your new homepage first — properly, not a template with your logo dropped on it. You look at it. If you love it, we build the rest together. If you don't, you've lost nothing and you owe me nothing.

R3 500 for a one-page site, R7 500 for a business website. Those are the real numbers, not a "starting from".

Five live client sites, 5.0 on Google, and you deal with me directly the whole way through.

WhatsApp me and send your current site if you have one.
```

**Headline:** `See your new homepage before you pay`
**Description:** `Free homepage design · Alberton, working anywhere`

---

## Ad 2 — Filter

Run this one against the bakkie. They're opposites — one invites, one repels —
so you learn something real rather than comparing two shades of the same ad.

**Creative:** `ads/hook-filter-portrait.png`

**Primary text**

```
If your website is working, don't message me. Genuinely — if it brings you enquiries and you're happy with it, you don't need me and I won't pretend otherwise.

This is for the other kind. The site a cousin built in 2019. The one that looks broken on a phone. The one you'd rather describe than send.

I'll design your new homepage first, for free, so you see exactly what you'd be paying for before any money moves. If you don't like it, we shake hands and that's that.

Five live client sites, 5.0 on Google, and you deal with me directly from the first message to launch day.

WhatsApp me and send the link.
```

**Headline:** `Embarrassed to send your website link?`
**Description:** `I'll design your new homepage free`

---

## Held back

**Apology hook** (`ads/hook-apology-portrait.png`) — strong, but it overlaps
with Filter. Run it next round against whichever of the two wins.

**Price creative** (`ads/price-portrait.png`) — better suited to a website
campaign than a WhatsApp one, because the prices do the qualifying before the
click rather than in the chat.

---

## What to judge it on

**Replies. Not reach, not clicks, not cost per click.**

A WhatsApp campaign bypasses the pixel — Events Manager will not see these
conversations, so the measurement is your own phone.

After five days and R250, write down:

- How many chats opened
- How many were real businesses rather than time-wasters
- How many sent a website link
- How many are still talking to you a week later

One real conversation with a dealership owner is worth more than 20,000 reach.
If R250 produces two serious conversations, that is a channel worth funding. If
it produces none, the creative or the audience is wrong — and you'll know which
by whether people opened chats at all.

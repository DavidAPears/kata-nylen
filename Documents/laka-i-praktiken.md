# LÄKA i praktiken — brief, decisions and open questions

A paid audio programme based on *Psykologisk resiliens*, sold from this site.
**Nothing is built.** This is the written record of what has been asked for,
what has been answered, and what still blocks a start.

Sources: Kata's assistant, 21 Nov 2026 (the brief) and 30 Dec 2026 (the
content estimate and the VAT answer).

---

## 1. What Kata asked for

> Kata would like to sell LÄKA i praktiken, a four-week audio programme based
> on her book Psykologisk resiliens, for SEK 199 as a one-off purchase. The
> goal is for people to buy, receive and use the programme entirely on their
> own, with delivery handled automatically.

The flow, as she described it:

1. A **free sample** plays on the existing book page, with no email address
   required. A buy button sits beside it.
2. **On payment**, the buyer is emailed a personal access link to a private,
   mobile-friendly page. Everything is available immediately, and the link can
   be reused to come back.
3. **After 7, 14 and 21 days**, a short email points at the next session in the
   suggested weekly order.

Two constraints she set explicitly:

- Payment confirmation must trigger the emails **even if the buyer closes the
  checkout tab**. That rules out doing any of this in the browser after
  checkout, and means a payment webhook.
- **Kata must be able to replace audio files and edit the exercise text
  herself**, without us.

---

## 2. What is now confirmed

| Question | Answer | When |
|---|---|---|
| Price | SEK 199, one-off | 21 Nov |
| VAT rate | **25%** | 30 Dec |
| Audio | **Five recordings**, roughly 5 to 15 minutes each | 30 Dec |
| Free sample | A short separate audio sample | 30 Dec |
| Written material | One downloadable **PDF workbook**, roughly 8 to 12 pages | 30 Dec |
| Selling entity | Kata's Swedish AB | 21 Nov |
| Payment methods | Swish preferred, cards acceptable | 21 Nov |

**On the VAT answer.** 25% is Kata's decision and it is the defensible one for
a downloadable programme sold as a digital service. The reason it was worth
asking is that Sweden charges 6% on books and audiobooks, and a programme
built from a book sits near that line. Her accountant, not this site, owns the
final call, and the number lives in one place in the code when we build it so
it can be changed in a minute.

---

## 3. Two things the new answers changed

**Five recordings, not four.** The brief says a *four-week* programme and
"all four audio sessions". The estimate says five recordings. LÄKA also has
four letters, and the site already carries a correction for exactly this: the
book's four movements were published here as five until Kata caught it.

The innocent reading is an introduction plus the four movements. That may well
be right, but it is a guess, and this is the second time the count has been
ambiguous. **Ask before building anything that counts sessions.** If it is
five, the 7/14/21 day email sequence also needs a fourth send, or an
introduction that is not on the clock.

**The PDF changes the delivery job.** The brief said "written exercises" on
the page. A single downloadable PDF is simpler to build and simpler for Kata
to replace, but it is also the thing most likely to be forwarded. That is a
trade she should make knowingly rather than one we make for her.

---

## 4. Still open

- **Is it four sessions or five?** See above. Blocking.
- **Who is the merchant of record?** Selling a digital product to consumers
  across the EU drags in VAT MOSS unless a reseller takes that on. This is the
  single biggest cost difference between the options below and it is a
  question for her accountant.
- **Does she want refunds?** EU distance selling gives a 14 day right of
  withdrawal, which a buyer can waive for digital content only if they are
  asked properly at checkout. The checkout has to be built to ask.
- **How does she replace the audio herself?** Nothing on this site has an
  admin interface today. Whatever is chosen has to be something she can use
  without us, which is as much a constraint on the answer as the price is.

---

## 5. Recommendation, unchanged from November

Keep the **sample and the sales page on katanylen.com**, where they do the
site's own job of selling the book and the work, and let an off-the-shelf
platform handle **checkout, access and the email sequence**.

The custom route is not hard to describe: Stripe Checkout, a webhook, signed
access links, a private page, three scheduled emails. It is the *operating*
of it that costs, and the parts that cost are the parts Kata would end up
depending on us for: VAT registration, refunds, a buyer who lost their link,
an audio file she wants to swap on a Sunday.

**Decide the merchant-of-record question first.** It determines everything
else, and it is the one question here that cannot be answered by writing code.

# BriefReady

**BriefReady turns one pasted client project request into an editable brief.**
It separates what the client actually said from what is vague and what nobody
has decided yet, then drafts a brief, a checklist and questions to send back.

- **Live demo:** https://sushmitha666.github.io/Hack123/
- **Source code:** https://github.com/Sushmitha666/Hack123

## The problem

Freelancers and small teams get project requests by chat or email that leave
out the pages, features, content, deadline or definition of done. A request
like "Build a modern website quickly" does not say how many pages, what the site
must do, who supplies the content or what "quickly" means. If those details are
guessed, the client and the builder expect different results.

## What BriefReady does

1. Paste one project request.
2. The original wording stays on screen beside the review, with matched phrases
   highlighted. Click a phrase to jump to its review item, and back.
3. Every point is labelled **Confirmed**, **Unclear** or **Missing**. Confirmed and
   Unclear items quote the client's exact words.
4. Vague wording ("modern", "simple", "ASAP", "easy", "etc.", "something like X")
   is flagged, and 11 important decisions are checked: pages, features,
   deadline, budget, content owner, definition of done, design direction, goal
   and audience, platform, revisions, support.
5. An editable **brief** and **deliverables checklist** are generated using only
   Confirmed details. Anything unresolved reads "To be confirmed".
6. A short, prioritised list of **questions for the client** (at most 8) can be
   edited, unticked and copied as one message.

## How to try it

Open the live demo and click **One line**, **Bakery** or **Clinic** under the text
box, or paste your own request and press **Review request**. No sign-up or
installation is needed.

## How it works

The analysis runs in the browser with fixed rules, not a language model.

- Patterns and word lists find deliverables, named pages and page counts,
  features, tools or platforms, budget figures, dates, durations and statements
  about who will supply what.
- A dictionary of vague terms, grouped by area (design, time, quality, scope,
  references), marks wording that cannot be built or checked as written.
- Eleven decision checks find what the request never settles.
- Each result is an item with a status, a label and the exact phrase and its
  position in the original text. An overlap guard stops one phrase being used
  twice.
- The highlighted original, the review, the brief, the checklist and the
  questions are all drawn from the same list of items, so they cannot disagree.

**Why rules instead of AI generation:** the brief must never contain an invented
detail, results must be repeatable and testable, and the pasted request stays
private. A date inside a responsibility ("I will send photos by Friday") is kept
with that responsibility and is not treated as the project deadline.

## Tests

`test.js` runs the real analysis code on 10 test requests and checks 38 expected
results. It also checks that every quoted phrase is exact text from the original
request.

```
node test.js
```

Needs Node.js 16 or later, and `index.html` in the same folder.

## Technology

- HTML, CSS and plain JavaScript in one file (`index.html`)
- No framework, server, database, account, external API or AI model
- Fonts: IBM Plex Sans and Source Serif 4 from Google Fonts (with fallback fonts)
- Hosting: GitHub Pages

## Privacy and responsible design

- The pasted text is processed in the browser. It is not sent to any server or
  stored.
- Output is a draft. Nothing is sent or decided automatically, and the user
  edits everything before use.
- Unknowns are shown as "To be confirmed", never filled in.
- Status is shown by text and underline style as well as colour. Highlighted
  phrases can be used with the keyboard. The layout works on phones and follows
  the system light or dark setting.

## Project files

| File | Purpose |
|---|---|
| `index.html` | The whole product |
| `test.js` | Automated checks |
| `README.md` | This file |

## Known limitations

- English only.
- Logos, video and writing projects are not recognised as deliverables yet.
- Dates written as events ("before Diwali", "Black Friday") are not read as
  dates, so the deadline stays open.
- About 17 common features are recognised; others (for example maps) are missed.
- Edits to the brief and questions are lost if you press Review again or reload.
- No file download yet (copy only).
- Long email threads are treated as one request.
- "Confirmed" means the client wrote it, not that it is realistic or complete.

## Planned for Round 3

1. **Client reply mode:** paste the client's answers and turn Missing and Unclear
   items into Confirmed, with the client's quote.
2. **Smarter extraction and conflict detection:** more date, currency and number
   formats, more project types, and warnings when a request contradicts itself.
3. **Saved briefs, version history and export:** compare versions and export as
   Markdown or a print view.

## AI assistance disclosure

The first version of the code and interface, and later fixes, were produced with
Claude (Anthropic) working from the hackathon problem statement. I reviewed the
output, wrote and ran the tests, deployed the site, and am responsible for the
submitted work.

## Author

Sushmitha Rajmohan (solo entry)

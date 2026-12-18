# BriefReady

A website that turns one pasted client project request into an editable brief.
It marks each point as Confirmed, Unclear or Missing, quotes the client's own
words, and writes a checklist and prioritised questions to send back.

## Live demo
https://sushmitha666.github.io/Hack123/

## How it works
Fixed rules run in the browser. They extract stated deliverables, features,
budget, dates and responsibilities, flag vague words such as "modern" and
"ASAP", and check 11 decisions the request may not settle. The brief and
checklist use only Confirmed details. Everything else says "To be confirmed".
No server, no database, no external API. The request never leaves the browser.

## Tech
HTML, CSS and JavaScript in a single file. Fonts: IBM Plex Sans and
Source Serif 4 (Google Fonts).

## AI assistance disclosure

The first working version of the code and interface was generated with
Claude (Anthropic) from the hackathon problem statement. I reviewed the
output, tested it with example requests, uploaded it to GitHub and
deployed it with GitHub Pages. The product design decisions (rule-based
analysis instead of AI generation, so the brief never contains invented
details, and in-browser processing for privacy) were chosen to match the
problem statement.

## Known limitations
English only. The rules cover common phrasing and will miss some wording.

## Author
Sushmitha Rajmohan (solo)

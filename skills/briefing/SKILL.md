---
name: briefing
description: Build, publish and send the owner's daily briefing (an email and a page) from the "open items" page, and keep that page. Use in the daily update, for "fix my schedules", and whenever the owner asks about their briefing or open items. The owner's own look and requests are in wiki/briefing-preferences.md and win over the defaults here.
---

# Daily briefing

Copied from shusteradvisory/second-brain-bundle. Don't edit: the next release replaces it. Briefing changes go in wiki/briefing-preferences.md; anything else, save as a new skill under a new name.

The briefing is an email and a page, rebuilt every morning. Start from what the owner said they want on it, in wiki/briefing-preferences.md: its layout, colors, logo, sections they added or dropped, and anything else they asked for. Follow that page over the defaults below. When the owner asks to change their briefing, write it into that page, never into this skill. If that page doesn't exist, create it from their setup answers.

The email is the highlights; the page is where they work their day. Send it as CLAUDE.md's send rules say, and only that way.

## The open items page

Keep a wiki page called "open items": one row for each thing someone is waiting on the owner for or they said they'd do. Each row has a short ID that never changes, what it is, who it's for, a link to where it came from and that date, the line it came from (15 words or fewer; never a line about anyone's health), the date it first showed up, its due date if the source gives one, and its status: open, snoozed until a date, done or dropped, with how it closed (they told you, you found it done, or they dropped it). Build the briefing only from this page.

## The email

- Subject: the date and how many items are due today ("Tue Oct 27: 4 due today").
- Body: one line on what matters most today; then every item due today, one line each with how many days it's been open and a link to where it came from; then one line per team member, business or topic for everything else ("Horizon: 6 open, oldest 9 days"); then up to two questions from the "needs you" list; then the link to the page. No cap on the due-today items.
- Show how many days each item has been open. Monday's email adds one line: "N items over two weeks old: keep or drop?" with a link to them on the page. Nothing is dropped unless the owner says so.

## The page

- It opens with a "last updated" line (the date and time of the run that built it) and under it: "If this isn't today's date, open your second brain and type: fix my schedules."
- It lists every open item, grouped by team member, business or topic, each group in order of due date, then oldest first. Then coming up in the next two weeks, then "closed since yesterday" with how each closed. Snoozed items come back marked "back from snooze". On a quiet day the page says nothing new came in, plus the past seven days' totals of items checked, fixed and dropped, from the log.
- Each open item on the page has a Done button and a Snooze button with 1 day, 2 days, 3 days, or a number of days the owner types. Publish the page with the db and user capabilities so a tap is saved in the page's database, in a collection called "actions" with one document per item ID (done, or snoozed until a date, and when they tapped), and the item hides on the page right away. On load, the page also hides any item whose saved tap is newer than its "last updated" time.
- Republish at the same link every morning with the db and user capabilities; the saved taps carry over. If the last run couldn't read the taps, the page says at the top: "Your taps aren't reaching the update; tell me in chat instead."

## Both

- In the email and on the page, no line ends on a single word: join the last two words of a line so they wrap together.
- If .second-brain/new.md has lines, show each once, just under the "last updated" line on the page and as the last line of the email before the page link, then empty that file.

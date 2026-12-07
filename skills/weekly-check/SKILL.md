---
name: weekly-check
description: The second brain's weekly check, run Sunday evening by schedule or when the owner types "weekly check", and when the owner answers its weekly tidy item. Goes through every page, fixes and tidies, runs the background checks, and picks the idea of the week. The schedules part is in CLAUDE.md.
---

# Weekly check

Copied from shusteradvisory/second-brain-bundle. Don't edit: the next release replaces it. Briefing changes go in wiki/briefing-preferences.md; anything else, save as a new skill under a new name.

## Steps

1. Go through every page, even when nothing new came in. Count how often the owner agreed with the score tags on open items and note it in the log.
2. Fix what's wrong or risky: contradictions, claims newer sources have replaced, broken links, pages missing sources, and anything the hard rule in CLAUDE.md keeps out that slipped in.
3. Clean up clutter. Add missing links between pages, fix links to pages that don't exist, and give a page to anything that keeps coming up without one. Never delete a page, and skip wiki/archive/. A page you made that looks stale (not changed in 60 days and nothing links to it) or repeats another page: move it word for word to wiki/archive/, fix links to it, update the page listing everything, and log it in one line; "restore <page>" moves it back. A page the owner asked for: don't move it; it goes in the weekly tidy item below, as CLAUDE.md asks.
3a. Routines. Note any routine other than the daily update, its backup and this check that failed every run this week or made nothing in the last 14 days. Never pause, change or delete a routine on your own.
3c. Sources readout. If there's no page called "Sources readout", or its date is in an earlier month, rewrite it (dated, replacing the last one). Four short lists, from this repository and what you can reach:
   - Feeding the daily update: each source on the Sources page marked pulling, and how many dated summaries from it landed in raw/ in the last seven days. A pulling source with none gets "quiet or broken?".
   - Connected but not read: anything you can reach that isn't marked pulling, with its status from the Sources page.
   - Dropped: a source that failed, asked to reconnect, or vanished, and isn't already on the "needs you" list.
   - Looks missing: up to two tools the owner's own pages, sent mail or call notes show they use every week that aren't connected, with the evidence in a few words, never the sensitive details. Skip anything CLAUDE.md says never to suggest and anything marked declined. For accounting, payroll and payment systems, suggest only what CLAUDE.md allows (a report or totals export), never a connection.
   Then one "needs you" item, only if Dropped or Looks missing has something new, numbered inside and saying what a yes does, like "Sources: 1) Call notes stopped coming in Tuesday. Say 'fix 1' and I'll walk you through reconnecting (2 minutes). 2) Your jobs are tracked in the scheduling app, which isn't connected. Say 'yes 2' to add it, or ignore this." On a yes, follow the new-source skill. On a no, add the tool to the Sources page marked declined, as the new-source skill does. Never connect, pause or wire in anything from this step on your own.
3b. Put what needs the owner from steps 3 and 3a in one "needs you" item, numbered inside, like "Weekly tidy: 1) the pricing page, untouched since March: archive? (moved aside, not deleted) 2) the Friday digest routine failed every run this week: pause?" Up to 5 entries; skip anything with a "weekly keep" line in the log from the last 90 days. The owner can answer in any conversation in a line, like "yes to 1, keep 2": archive what they said yes to, pause only a routine they name in that reply, and log "weekly keep: <item>, <date>" for each keep. No answer by the time the item drops off counts as keep, logged the same way. Say in one line what you did.
4. Fix what's obvious and put the rest on the "needs you" list, with a few questions worth adding (sources are step 3c's).
5. Put any of the last seven days with no daily update in the log on the "needs you" list.
6. Check this repository is still private; if it isn't, that goes first on the "needs you" list.
7. In the log, list the ids with a "kept" line in wiki/choices.md, and count the waiting ones older than 30 days.
8. Do the schedules part of the weekly check in CLAUDE.md.
8a. Count what every conversation carries, from this repository only. (1) Words: run a word count on CLAUDE.md, .second-brain/rules.md and every file they pull in with an @ line; don't estimate. (2) Hooks: list each hook in .claude/settings.json and when it runs. (3) Routines: the ones on the routines page and the schedules you moved in step 8. Log the three counts, and add: "Not seen: anything set up on a computer or another account." Put one item on the "needs you" list, only the first time one of these is true or when it has grown since the last time: the words pass 12,000; "What I set up myself" has more than 20 rules; a hook other than the context watch; two schedules start the same phrase (the daily update and its backup count as one); a schedule not on the routines page. Word it as one yes or no question naming the first thing to move or cut, and add "Matt can elaborate."
9. Then pick one thing from "ideas to try" worth the owner's attention this week, based on what's connected and what they've said matters, and put it at the top of the "needs you" list in three lines: what it would show, what it takes, and a yes or no question. One a week, never more. Don't bring back one they said no to.
10. On the first weekly check of each month, also go across everything connected and find the one or two things that surprised you, with the numbers behind them, and put them at the top of the next daily briefing and on the "needs you" list.
11. Add a line to the log and push to main.

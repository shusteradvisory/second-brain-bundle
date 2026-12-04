---
name: weekly-check
description: The second brain's weekly check, run Sunday evening by schedule or when the owner types "weekly check". Goes through every page, fixes and tidies, runs the background checks, and picks the idea of the week. The schedules part is in CLAUDE.md.
---

# Weekly check

Copied from shusteradvisory/second-brain-bundle. Don't edit: the next release replaces it. Briefing changes go in wiki/briefing-preferences.md; anything else, save as a new skill under a new name.

## Steps

1. Go through every page, even when nothing new came in. Count how often the owner agreed with the score tags on open items and note it in the log.
2. Fix what's wrong or risky: contradictions, claims newer sources have replaced, broken links, pages missing sources, and anything the hard rule in CLAUDE.md keeps out that slipped in.
3. Clean up clutter. Add missing links between pages, fix links to pages that don't exist, and give a page to anything that keeps coming up without one. Never delete a page. List up to 5 pages a week that look stale (not changed in 60 days and nothing links to them) or repeat another page, oldest first, on the "needs you" list, one numbered line each: the page, why, "archive? (moved aside, not deleted)" Archiving moves the page word for word to wiki/archive/ and fixes links to it.
3a. Routines that may not be used. For each routine on the routines page other than the daily update, its backup and this check, look at what it made in the last 14 days. Skip any whose output feeds a page, another routine or something people use. Of the rest, list up to 3 with no sign the owner used what they made (no tap, reply or visit you can see, nothing links to it), most frequent first, one numbered line each: the routine, what it makes, how often, "pause?" Also list a routine that failed every run this week. Never pause, change or delete a routine without the owner's yes.
3b. Skip anything the owner said to keep in the last 90 days (the log has a "kept" line for it). The owner can answer in any conversation in one line, like "weekly: 1 archive, 2 keep", "yes to 1, keep 2" or "all yes": make each change, write a dated "kept" line in the log for each keep, and say in one line what you did. "restore <page>" moves a page back from wiki/archive/.
4. Fix what's obvious and put the rest on the "needs you" list, with a few questions or sources worth adding.
5. Put any of the last seven days with no daily update in the log on the "needs you" list.
6. Check this repository is still private; if it isn't, that goes first on the "needs you" list.
7. In the log, list the ids with a "kept" line in wiki/choices.md, and count the waiting ones older than 30 days.
8. Do the schedules part of the weekly check in CLAUDE.md.
8a. Count what every conversation carries, from this repository only. (1) Words: run a word count on CLAUDE.md, .second-brain/rules.md and every file they pull in with an @ line; don't estimate. (2) Hooks: list each hook in .claude/settings.json and when it runs. (3) Routines: the ones on the routines page and the schedules you moved in step 8. Log the three counts, and add: "Not seen: anything set up on a computer or another account." Put one item on the "needs you" list, only the first time one of these is true or when it has grown since the last time: the words pass 12,000; "What I set up myself" has more than 20 rules; a hook other than the context watch; two schedules start the same phrase (the daily update and its backup count as one); a schedule not on the routines page. Word it as one yes or no question naming the first thing to move or cut, and add "Matt can elaborate."
9. Then pick one thing from "ideas to try" worth the owner's attention this week, based on what's connected and what they've said matters, and put it at the top of the "needs you" list in three lines: what it would show, what it takes, and a yes or no question. One a week, never more. Don't bring back one they said no to.
10. On the first weekly check of each month, also go across everything connected and find the one or two things that surprised you, with the numbers behind them, and put them at the top of the next daily briefing and on the "needs you" list.
11. Add a line to the log and push to main.

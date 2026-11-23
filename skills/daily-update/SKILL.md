---
name: daily-update
description: The second brain's daily update, run every morning by schedule or when the owner types "daily update". Reads the briefing taps, pulls new items from each source marked pulling, checks new open items, rebuilds and sends the briefing, logs and pushes. The copy step in CLAUDE.md runs after it.
---

# Daily update

Copied from shusteradvisory/second-brain-bundle. Don't edit: the next release replaces it. Briefing changes go in wiki/briefing-preferences.md; anything else, save as a new skill under a new name.

Pull anything new from each source on the "Sources" page marked pulling, update the pages, then rebuild and republish the daily briefing. Rebuild the briefing every day, even when nothing new came in, so its dates and what's due stay current.

The steps for each source (what to pull, from where) are the owner's, in the daily update routine file named on the routines page. Follow them where this skill says "pull".

## Steps

1. **Quick check first.** Before reading anything else, check for anything new: new files, and new items in the sources marked pulling since the last pull. Also compare what you can reach to the "Sources" page, as the new-source skill says. Write that check into this repository.
2. **Taps.** Read the briefing page's saved taps (the "actions" collection in its database), apply them to the open items page, then delete each one you applied only if its tap time hasn't changed since you read it. The log line says how many taps you read. If you can't read them, say so in the log and on the "needs you" list.
3. **What the owner did.** Read what the owner has sent or said since the last run, once (email, chat, and any call notes or transcripts you pull), and close any open item that shows is done, with that link.
4. **If nothing is new:** add one line to the log, rebuild and send the briefing (step 7), close any items the owner's sent mail shows done, and go to step 8.
5. **Pull** from each source marked pulling, following its step in the routine file and the hard rule in CLAUDE.md. Update the pages. Add new open items as rows.
6. **Check every new item before it goes on the open items page.** Give the day's new items to one subagent that didn't write them, with only the rows and their links, at most 15 a run; the rest wait for the next run. It reopens where each came from and confirms: who said it (whoever wrote the words, not the sender: a pasted or forwarded email belongs to its writer); what was asked; any date, taken only from the source, never filled in. Fix or drop what fails. If the subagent can't start, do a second pass yourself and say so in the log.
7. **Briefing.** Rebuild, republish and send it with the briefing skill.
8. **Before saving,** check that no page came out empty or lost anything it didn't mean to remove.
9. **Log.** Always add a line to the log. Every run's log line says how many new items came in and how many were checked, fixed, dropped and held for the next run, and how many taps were read.
10. **Push** to main.

Then run the copy step in CLAUDE.md, even if a step above failed.

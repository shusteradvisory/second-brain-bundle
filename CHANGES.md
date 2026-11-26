# Changes

The only release history. One dated entry per release, newest first. Entries are never deleted. The copy step reads the lines that start with "- " in this form:

    - <kind> [usage] <id> [pruned <date>] | <text> | <text>

Kinds: `background` (applies, log line only), `new` (applies, one "New:" line in the next briefing; first text is that line), `ask` (waits for the client's yes; first text is the question, second is the "until yes" text). `usage` means a full week on Matt's brain first. `pruned <date>` is added later to an `ask` whose "Ask" heading has left the files. When Matt moves `stable`, add `stable: <commit>` under the entry.

## 2026-11-26: model and helper cost lines

- background usage 2026-11-26-model-keep | Routines section: pick the model before a job and keep it; don't compress a conversation to save cost, start a fresh one from wiki/where-we-left-off.md.
- background usage 2026-11-26-cheap-helpers | Routines section: helpers get the cheapest model that does the job accurately; a blocked cheap helper is reported, not retried on a pricier model.

## 2026-11-23: first release

Baseline: the shared text of setup version 2026-10-26, moved out of each client's CLAUDE.md into this bundle. The first copy into any brain runs only in a prompt run with the client.

- background 2026-11-23-rules-moved | The shared rules from setup 2026-10-26 now come from .second-brain/rules.md, imported by CLAUDE.md; the floor, send rules and schedules stay in CLAUDE.md. Wording edits only where a rule now points to a skill or to CLAUDE.md.
- background 2026-11-23-skills-split | The daily update, weekly check, briefing and new-source rules are now the skills daily-update, weekly-check, briefing and new-source. check-before-asking and document-review keep their names and text; only the "Installed by the second brain setup" line became the "Copied from" line.
- background 2026-11-23-briefing-preferences | The owner's briefing look and requests live in wiki/briefing-preferences.md; the briefing skill reads it and follows it over its defaults. The new-source skill's step 3 changes the briefing preferences, not the briefing skill.
- background 2026-11-23-left-off | The where-we-left-off page rule (11/2 Part C, with D23) is a shared rule. The page is created on first need if missing. The context hook is not part of the copy.
- background 2026-11-23-ask-first | How a change that asks first works: wiki/choices.md, one question a day at the end of a reply, no answer counts as no, scheduled runs never ask.
- background 2026-11-23-new-lines | The briefing shows any "New:" lines from .second-brain/new.md once, then empties it.
- background 2026-11-23-own-rules | An owner's own standing rules go under "What I set up myself" in CLAUDE.md, never in the shared rules.
- background 2026-11-23-examples | The snooze-and-done examples are generic ("the supplier invoice", "the license renewal") so no client name sits in a public repo.
- background 2026-11-23-copier | The copier (copier/copy.js) lives in this bundle and runs from a fresh clone each morning; each client's CLAUDE.md keeps only the fixed fetch, run and check part.
- background 2026-11-23-weekly-asks | The weekly check logs kept ask ids and counts waiting asks older than 30 days.

Not in the copy, for the record: `hooks/context-watch.js` is the D23 version (400k warm, then every 100k; no cold trigger), installed only in a prompt run. `floor/behavioral-health.md` adds the money and card line from the owner-operator floor to the behavioral health hard rule's "never suggest" paragraph.

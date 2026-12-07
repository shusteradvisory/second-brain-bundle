# Changes

The only release history. One dated entry per release, newest first. Entries are never deleted. The copy step reads the lines that start with "- " in this form:

    - <kind> [usage] <id> [pruned <date>] | <text> | <text>

An entry can end with two more texts, always last and in this order: `applies if: <condition>`, for a change that only fits some setups, and `drive: <instruction>`, the whole instruction for brains kept in Google Drive or a Claude Project, which read this file directly. The copier ignores both. A Drive or Project brain acts only on entries with a `drive:` text and lists the rest as repo only.

Kinds: `background` (applies, log line only), `new` (applies, one "New:" line in the next briefing; first text is that line), `ask` (waits for the client's yes; first text is the question, second is the "until yes" text). `usage` means a full week on Matt's brain first. `pruned <date>` is added later to an `ask` whose "Ask" heading has left the files. When Matt moves `stable`, add `stable: <commit>` under the entry.

## 2026-12-07: sources readout

- new usage 2026-12-07-sources-readout | Once a month your weekly check now tells you if anything stopped coming into your morning update, and asks before connecting anything. | applies if: the brain has a weekly check or a morning job | drive: Once a month, on the first morning job of the month, rewrite a page called "Sources readout" (dated): 1) each connector or folder this job reads, and how many items it saved from each in the last seven days, marking any with none "quiet or broken?"; 2) anything connected that this job doesn't read; 3) anything that failed or asked to reconnect; 4) up to two tools the owner's own email or notes show they use every week that aren't connected, with the evidence in a few words, never for accounting, payroll or payment systems. If 3 or 4 has something new, add one line to the briefing saying what it is and what a yes does, like "Call notes stopped coming in Tuesday. Say 'fix 1' in a chat and I'll walk you through it." Never connect, disconnect or change what this job reads on your own; a yes in chat is when you help.

## 2026-12-03: tidy without deleting, one weekly question

- new 2026-12-03-weekly-ask-first | Your weekly check now moves stale pages aside instead of deleting them (say "restore" and the page name to bring one back) and asks you once a week, in one item, about pages you asked for and routines that keep failing.
- background 2026-12-03-before-after | Routines section: before changing what a routine or a skill the owner uses does, show what it does now and after, and wait for yes, unless the owner just asked for it.

## 2026-11-26: keep the always-read rules small

12,000 words and 20 rules are starting targets, not tested limits; revisit after the first 8a log lines.

- ask 2026-11-26-own-rules-pages | When you give me a standing rule, can I save it on the page it's about (a person, a business, a routine) and tell you where, so only rules for everything are read every time? Yes or no. | When I give you a standing rule of my own, add it under "What I set up myself" in CLAUDE.md (asking first, as CLAUDE.md says).
- background usage 2026-11-26-weekly-size | Weekly check step 8a: word count of what every conversation reads, hooks and routines, from the repository only; one yes or no "needs you" item the first time (or when grown) it passes 12,000 words, more than 20 own rules, an extra hook, or a duplicated or unlisted schedule.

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

# second-brain-bundle

The shared rules and skills for the second brains Matt Shuster sets up for small-business owners. Each client's own private repository copies them in at the end of its daily update. Public on purpose: it holds only Matt's rules, never client data.

## Map

| Path | What it is | Copied into a client's repo? |
|---|---|---|
| `rules.md` | The always-on shared rules | Yes, to `.second-brain/rules.md`, imported by the client's CLAUDE.md |
| `skills/<name>/` | daily-update, weekly-check, briefing, new-source, check-before-asking, document-review | Yes, to `.claude/skills/<name>/` |
| `CHANGES.md` | The release history, read by the copier | No (read from its temporary clone) |
| `copier/copy.js` | The copier: copies rules and skills in, keeps edited copies aside, records asks and "New:" lines | No. Run from a temporary clone each morning by the client's fixed copy step |
| `floor/` | The rules that stay in each client's CLAUDE.md: owner-operator and behavioral-health variants | No. The setup prompt writes the right one once |
| `hooks/context-watch.js` | Master of the context hook (warns at 400k, then every 100k) | No. Installed and updated only in a prompt run with the client |
| `README.md` | This page | No |

The fixed part of the copy step (fetch, run, check) lives in each client's CLAUDE.md, so no release can change it. It clones this repo at the client's channel, runs `copier/copy.js`, and keeps the result only if the copier changed nothing outside `.second-brain/`, the bundle's skill folders and their `-own` copies, `wiki/choices.md` and `wiki/rules-edits-*`, and left every answered line in `wiki/choices.md` as it was. Otherwise it restores everything and says so on the "needs you" list. A copier that crashes or prints no `COMMIT:` line is treated the same way.

Copier rules: never clone, commit or push; exit 1 on any error; saved formats (`VERSION`, `copied.txt`, `seen.txt`, `wiki/choices.md`) only gain fields, and lines it doesn't understand are skipped, never rewritten. A copier change is tested on `main` like any other change and counts as `background`.

## Channels

- `main`: Matt's own test brain. Every push reaches it the next morning.
- `stable` (a tag): every client. Moved forward once a release has run clean on Matt's brain for a few days; a week for anything marked `usage`.

No other branches or tags. Rollback: move `stable` back to the previous entry's `stable:` commit.

## Which changes ask first

A change to any of these asks the client first (an `ask` entry and a `### Ask <id> (applies only on yes)` heading holding the new text):

- `rules.md`: the "Ideas to try" section; the snooze-and-done-in-words rule and the "needs you" list rules; the routine-phrase rule; the routines page rule.
- `skills/briefing/`: all of it (the email body, the page, buttons, "last updated", the open items page, days open).
- `skills/new-source/`: all of it.
- `skills/weekly-check/`: the idea of the week and the monthly surprises (steps 9 and 10).

Anything else in `rules.md` and the skills applies on its own (`background`, or `new` if the client would see something new). Never in the copied files: anything that sends, touches schedules, rewrites what the client set up, or renames a skill. Those are a prompt Matt runs with the client.

## Release checklist

1. Make the change in `rules.md` or a skill. A change that asks first goes under its own `### Ask <id> (applies only on yes)` heading; the old text is never kept here.
2. Add the `CHANGES.md` entry: dated, every change on its own line with its kind and an id, ending with `applies if:` when it only fits some setups and `drive:` (the full instruction) when Drive and Project brains should get it, both after the until-yes text; each `ask` with its question (yes or no, plain words, no context needed) and its "until yes" text; `usage` on anything that changes how much the client's runs use.
3. Push to `main`. Read Matt's next morning run: the log line, the briefing, any ask. For a copier change, also confirm the run's commit is "Bundle <commit>", not "Bundle failed".
4. After a few clean days (a week for `usage`), read the whole `copier/copy.js` diff since the last `stable` (it runs as code in every client session), then move `stable` to that commit and add `stable: <commit>` under the entry.
5. To prune an ask: remove its heading in a release and add `pruned <date>` to its entry. Never delete an entry.

Keep two-factor sign-in on the owning account and tag protection on `stable`.

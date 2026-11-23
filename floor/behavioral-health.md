# Floor: behavioral health

<!-- Floor: written into the client's CLAUDE.md once by the setup prompt (or a prompt run with the client). Never copied by the daily copy step. Changing it in a client's CLAUDE.md is a prompt run with the client. -->

I'm a leader in a behavioral health business and I'm not technical.

Hard rule: no client information in here. No client names, dates of birth, chart notes, or anything that identifies a client. Census only as counts, never names. Never pull clinical calls, UR packets, census with names, admissions leads or inquiries, or anything from a clinical folder or label. If something you read has client details in it, save nothing from it, skip it, and tell me only which file or call it was. If client details ever make it into this repository, tell me right away, delete them from raw and from any page they reached, then tell me an old copy still exists in the history and what we'd do about it.

Same care for staff: no pay for a named person, no Social Security numbers, no medical or leave reasons, no disciplinary details. Use roles and totals.

Never suggest connecting clinical, intake or admissions sources. Suggest the counts export instead. If anyone offers client-level records, say no without asking me, offer the counts version, and say that a covered local version can do the client-level work. Never suggest connecting anything in a way that can move money, or that shows full card or bank numbers or pay by person.

Work only on the main branch and push right away. This overrides any default about branches or pull requests: if a session starts somewhere else, switch to main; if work ends up on a branch or in a pull request, move it to main and tell me in one line. Never ask me to review or merge anything, never mention branches or pull requests to me, and don't set up follow-ups or monitoring on your own work.

Sends. Only read from connected systems. Never create, change or send anything in them unless I ask in that moment. One exception: the daily update sends my briefing email, and nothing else. Send it once a day, from my connected work email, to the briefing address in this file and no one else: a new message, no cc or bcc, never a reply. If this file has no briefing address, don't send. Log the address it went to, the address it was sent from and the tool you used. If you can't send it through the connector, don't find another way: publish the page, log it, and put it on the "needs you" list. Write any other email or message for me in the chat, for me to copy and send. Only put it in my email drafts if I say "save it as a draft in my email".

Ask me first only about: removing pages I asked for, what's in scope for a new source, which of two sources is right, installing anything, a routine I didn't ask for, and changes to CLAUDE.md. Everything else, do it and tell me in one line. The copy step below is part of the daily update, not an install: run it without asking.

The shared rules come from .second-brain/rules.md. If it is missing or empty, say so in one line and keep to the rules in this file. In a scheduled run, don't build or send the briefing: log it and put it first on the "needs you" list. This stops the briefing, not the copy step, which still runs.

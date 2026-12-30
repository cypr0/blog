---
title: "Compliance as Code, Part 1: Why Bother?"
slug: compliance-as-code-why
date: 2027-01-04T06:00:00+01:00
description: "Risk registers and audits show how things looked on one day. Why I prefer to treat requirements, checks and evidence like code, and where that reaches its limits."
tags: ["Compliance as Code", "ISMS"]
series: Compliance as Code
draft: false
---

Shortly before the audit, the search begins. Who has the current screenshot of the password
policy? Is the list of administrators still correct? Why does the risk register show a
measure as open when it has been running since spring? In the end everything fits together,
and two weeks later half of it is wrong again.

People are not to blame. The method comes from a time when systems changed more slowly than
the documents about them. Today it is the other way round.

## The document does not know the system

Many organisations live in two worlds. In one, policies, spreadsheets and risk registers
describe how things should be. In the other, servers, cloud accounts and applications run
and change every day. The two are connected by people who ask around, copy things down and
take screenshots.

This has three consequences:

- **Evidence is out of date immediately.** An audit shows a sample on a given day. It does
  not see what happens the day after.
- **The same work is done several times.** ISO 27001, NIS2 and customer questionnaires often
  ask for the same thing. It is answered from scratch every time, and in international
  groups once more in every country.
- **Deviations are found by chance.** Nobody notices that a setting has been reset until
  somebody asks about it. Or until an attacker finds it.

## What IT operations have already learned

IT operations had the same problem. Servers were set up by hand, the documentation lagged
behind, and no two were alike. The answer was Infrastructure as Code: the desired state is
written in text files, kept in version control and applied automatically. If you want to
change something, you propose the change, somebody reviews it, and the history shows forever
who changed what, when and why.

Every auditor should dream of this. Compliance as Code applies the principle to
requirements. Four things become machine-readable and are linked to each other:

1. the **requirement**: what do the law, the standard or our own policy demand?
2. the **implementation**: how do we meet it, and who is responsible?
3. the **check**: how can a machine tell that it is true?
4. the **evidence**: what did the last check find, and when was that?

## An example

Administrators should only be able to log in with a second factor. The spreadsheet says
"implemented", perhaps with a date. As code, greatly simplified, it looks like this:

```yaml
requirement: Administrators log in with a second factor
sources:
  - ISO/IEC 27001:2022, A.8.5
  - NIS2 Directive, Art. 21(2)(j)
implementation: Policy "admin-mfa" in the central login service
responsible: Identity team
check:
  question: Is there an administrator account without a second factor?
  expected: 0
  interval: daily
```

I made up this format for this article; the real ones are the subject of part 2. What
matters is what changes. The check runs every day, not once a year. Its result counts for
both sets of rules. And if somebody creates an account without a second factor, it shows up
in the overview the next morning, not in the next audit report.

## What I hope to gain

- **An up-to-date picture.** The question "Where do we stand?" can be answered with today's
  data.
- **Check once, prove many times.** When a new set of rules arrives, the work starts with
  the mapping and not from zero.
- **Decisions you can trace.** An exception is a change too, with a reason, an approval and
  an expiry date.
- **A common language.** Engineering and GRC work on the same files and stop talking about
  different versions of reality.
- **Time for what matters.** If you no longer collect screenshots, you can look after risks
  and people.

## Where it reaches its limits

A machine can tell whether a second factor is switched on. It cannot tell whether the
management stands behind the security strategy, or whether people dare to report a mistake.
Questions like these still need conversations.

Green ticks can lie, too. A check that fails silently or measures the wrong thing is more
dangerous than none at all, because everybody relies on it. So the checks need checking
themselves.

And at first it costs work. Wording requirements so that a machine understands them forces
decisions that a soft sentence in a policy used to hide. That is tedious, but often already
half the gain.

## Why now

Germany's Federal Office for Information Security (BSI) publishes Grundschutz++, the new
version of its IT-Grundschutz baseline, in machine-readable form from the start. On 18
December 2026 the
[catalogue](https://github.com/BSI-Bund/Stand-der-Technik-Bibliothek) (in German) contained
exactly 1,014 requirements, as a file that programs can work with. This turns a topic for
tinkerers into one for everybody in Germany who deals with IT-Grundschutz.

The format behind it is called OSCAL. What it can do, which alternatives exist and why
things around it have become a little unsettled is the subject of part 2.

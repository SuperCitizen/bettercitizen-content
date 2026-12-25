# 0008: Voter registration links and election dates are a collection of their own

Status: accepted, 2026-12-25. It settles the open choices in [bettercitizen-content#12](https://github.com/SuperCitizen/bettercitizen-content/issues/12) with that issue's recommendation. Chris decided on 2026-12-15 that this data lives in this repo, and on 2026-12-25 accepted the rest as written here: the format, the dates listed and D.C. It uses the state slug of [ADR 0003](0003-laws-cases-and-states.md), decision 4.

This decision crosses repos. bettercitizen.ai draws `/act/register-to-vote` and `/act/calendar` from this data, and bettercitizen-core gives it to the apps, readable offline (bettercitizen-android `docs/core-requests.md`, R29).

## Context

bettercitizen.ai types one link per state into `src/app/act/register-to-vote/page.tsx`. On 2026-12-25 six of the 51 (Delaware, Iowa, Louisiana, Maine, Nebraska and New York) were "page not found", North Dakota's said the site is no longer active, and the rest mix three different things: a state's home page for elections, its page about registering, and its online form. The calendar page works out federal dates from the rules that set them (`src/lib/civic-dates.ts`) and sends readers to their state for everything else, because it has no state dates.

The apps have neither. Act needs a second tool before it can appear in their sidebars, and either page would be it.

## Decision

### 1. A collection of its own: `voting/<st>.yaml`

One file per state, named by its slug, the lowercase postal code. It does not go in ADR 0003's `states/<st>.yaml`. Those pages are essays of 300 to 700 words that change rarely and none is written yet; this is a table that must be checked on a schedule. Kept apart, this ships without waiting for 51 essays, and a correction to a deadline is a one-line diff. A state page links to its voting file by slug when both exist, and neither copies the other.

### 2. D.C. is included

Fifty-one files: the fifty states and the District of Columbia as `dc`. Its residents register, vote for president, and hold a primary, and the website lists it today. Core's place picker has only the fifty states, so an app shows D.C. here by name even where it can't be chosen as a place. The territories are left out for now; they can follow the same way.

### 3. The format

Virginia's file, up to its first election:

```yaml
slug: va
name: Virginia
checked: 2026-12-25
office:
  name: Virginia Department of Elections
  url: https://www.elections.virginia.gov/
registration:
  url: https://www.elections.virginia.gov/registration/how-to-register/
  online_url: https://vote.elections.virginia.gov/VoterInformation
elections:
  - date: 2027-06-15
    name: Primary election
    kind: primary
    ballot: [state]
    set_by: calendar
    register_by:
      - method: online
        date: 2027-06-04
      - method: mail
        date: 2027-06-04
        counts: postmarked
      - method: in-person
        date: 2027-06-15
        note: After June 4, at your registrar's office or polling place, on a provisional ballot.
    note: A party may choose its candidates another way, so not every race has a primary.
    sources:
      - type: pdf
        citation: Political party bulletin for the November 2, 2027 election, with the 2027 election calendar. Virginia Department of Elections.
        url: https://www.elections.virginia.gov/media/candidatesandpacs/2027-candidate-bulletins/2027-11-02-Pol-Party-Bulletin.pdf
      - type: pdf
        citation: Schedule of general elections, 2026 to 2030. Virginia Department of Elections.
        url: https://www.elections.virginia.gov/media/boardpapers/calendar/Five_year_election_day_calendar-2026_2030.pdf
      - type: statute
        citation: Va. Code § 24.2-416 (when registration records close). Code of Virginia.
        url: https://law.lis.virginia.gov/vacode/24.2-416/
      - type: statute
        citation: Va. Code § 24.2-414 (final day of registration). Code of Virginia.
        url: https://law.lis.virginia.gov/vacode/24.2-414/
      - type: statute
        citation: Va. Code § 24.2-416.4 (postmark on mailed applications). Code of Virginia.
        url: https://law.lis.virginia.gov/vacode/24.2-416.4/
      - type: statute
        citation: Va. Code § 24.2-420.1 (registering in person through election day). Code of Virginia.
        url: https://law.lis.virginia.gov/vacode/24.2-420.1/
```

- `checked` (required): the day someone last opened every link and source in the file. Readers can show it.
- `office` (required): the state agency that runs elections, and its elections home page.
- `registration.url` (required): the state's page that explains registering. `online_url`: its own online registration service, left out where there is none. `required: false` is for North Dakota, which has no voter registration. `note`: one sentence, where a reader needs it.
- `elections`, soonest first, one entry per election day:
  - `date` and `name` (what the state calls it).
  - `kind`: `primary`, `runoff` or `general`.
  - `ballot`, on primaries and runoffs: `president`, `state`, or both when they share a day. `state` means Congress and state offices.
  - `set_by`: `calendar` when the state has published the date, `law` when a statute fixes it and the state has published nothing yet. A reader should be able to say "set by state law; the state hasn't published its calendar yet".
  - `register_by`: the last day to register for that election, by `method` (`online`, `mail` or `in-person`). For mail, `counts` says whether the form must be `postmarked` or `received` by then. Where a state registers people at the polls, the in-person date is election day and `note` says how. A missing method means the state doesn't offer it, sets no deadline for it (Vermont, online and by mail), or has no deadline we could source.
  - `note`: one sentence, where a reader needs it.
  - `sources` (at least one): the lesson format (`type`, `citation`, `url`), backing every date in the entry.

### 4. Which dates are listed

For 2027 and 2028:

- **The federal general election, November 7, 2028**, in every file, because each state sets its own registration deadline for it.
- **Every state-run primary in 2028**, presidential and state, and any runoff whose date the law sets.
- **2027's regular state elections:** those in which voters across the state fill a state office (a governor, a legislature, a statewide court), with their primaries and runoffs.
- **The registration deadlines for each of these.**

Not listed: city, county and school elections; special elections; ballot-measure elections that depend on a question being put on the ballot; and primaries and caucuses that a party runs itself, which have no official source and different rules for who may take part.

### 5. A date is listed only when it is set

A date is set when the state has published it or a statute in force fixes it. An expected, proposed or "usual" date is left out. So is a deadline that lands on a weekend or holiday when neither the law nor the state's own published practice says what happens then. A missing date is honest and the reader still has the state's own site one tap away; a wrong one can cost someone a vote.

### 6. Sources

Every link and date comes from the state's own election office, its published laws, or federal law; where neither state source can be opened, another agency of the same state may stand in (Tennessee's presidential primary, for now). No party, campaign, advocacy group, news site or third-party tracker is a source, though one may help an author find the official page. `STYLE.md`'s rules on truth and sourcing apply in full: no invented addresses, and nothing from memory.

### 7. Keeping it current

This is the first content here that expires.

- About twenty of the state sites refuse automated requests, and some draw their text with scripts, so a script can't tell a dead link from a blocked one. A person or an agent opens those pages in a browser.
- Check every file at least twice a year, in January and July, and in the month before any election it lists. Update `checked` even when nothing changed.
- Legislatures move primaries, most often in the odd year before a presidential election, so every `set_by: law` date for 2028 is checked again after the 2027 sessions and becomes `calendar` once the state publishes it.
- Entries stay in the file after their day; readers hide what has passed.
- The apps get this in the content release, so an app that has not updated can hold an old date. Every reader shows `checked` and links the state's own page beside the dates.

## Rollout

As the parity rule requires (ADR 0003, decision 10): bettercitizen.ai's validator and seeding, then core's importer with the same rules, then the readers. `scripts/build-release.mjs` packs a fixed list of directories, so `voting/` reaches no app until it is added there, which waits for a core that knows the collection. Until then the files are inert. `README.md` gains a row for `voting/` when this is accepted.

Rules the validators should share: 51 files, slugs matching file names, `https` links, dates in order and in 2027 or later, a deadline never after its election, `online` deadlines only where there is an `online_url`, and `ballot` on every primary.

## Considered options

- **Fields in `states/<st>.yaml`.** One file per state, but it waits on 51 essays and mixes prose that lasts with dates that expire.
- **One file for the whole country.** Short to read, but every state's change is a diff to one file, and the rest of this repo is one file per entity.
- **The federal date alone,** as the website has now. Always right and needs no upkeep, but it doesn't tell a reader when their primary is or when they must register.
- **Rules instead of dates** ("the third Tuesday in June"), worked out by each reader. It would never go stale by itself, but the website and core would each need the same date arithmetic, holidays included, and a state that breaks its own rule would still need an override.
- **One deadline per election.** Simpler, but in many states the online, mail and in-person deadlines differ, and showing only one would tell some people they are too late when they aren't.

## Consequences

- The website and every app show the same links and dates, each with an official source and the day it was checked.
- Someone has to do the checking in decision 7. If nobody does, the 2028 dates will drift.
- Some 2028 dates are missing at first, because their states haven't set them.
- The website's page can offer the online form and the explanation separately, instead of one link that is sometimes either.

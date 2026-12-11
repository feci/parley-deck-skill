---
name: parley-tracker
description: "Author epics, user stories, and technical subtasks as canonical markdown files that read well for business people, technical people, AND the AI agents that implement them — then mirror them into any tracker (Jira, Linear, GitHub Issues, GitLab, Trello, a kanban board). Use when a Parley Deck idea or any backlog needs vendor-neutral, no-assumption, AI-implementable tickets with hybrid acceptance criteria and a tool-enforced gap-scan before work starts."
---

# parley-tracker

Use this optional Parley Deck add-on to write epics, stories, and technical subtasks. Each ticket serves business readers, technical readers, and the AI agent that implements it.

The Markdown contract and field schema are independent of vendor, tracker, and runtime. A connector can map them to trackers such as Jira, Linear, GitHub Issues, GitLab, Trello, or a kanban board. The skill writes text and emits a payload. Credentials belong to the connector. Keep unsupported fields in the file.

## Core Rule

**The tracker is a mirror. The markdown ticket files are canonical.**

Each ticket lives in the repository. YAML frontmatter supplies the machine contract. The body supplies the human contract. Trackers display a projection of that file. Never treat a tracker as a source of truth.

This package ships two ticket commands, `bin/validate.js` and `bin/claim.js`. File-to-tracker sync and `--pull` require a separate connector.

- The default sync direction is file to tracker.
- On `--pull`, copy only fields listed in `mirror-owned` from the tracker into the file. The default is `[status, assignee]`. Report other differences as conflicts.
- If the tracker lacks a field, omit it from the mirror. Keep its value in the canonical file.

A tracker comment, status change, or acceptance edit cannot silently change a requirement. For a requirement change found in a tracker, use a new Parley round, inbox escalation, or `IMPLEMENTATION.md` update. See [Relationship to Parley Deck core](#relationship-to-parley-deck-core).

## Writing standard (ASD-STE100)

Use ASD-STE100 Issue 9 for new English prose, including work outside a Parley idea.
In an idea, follow the live writing policy. Read Appendix B if the deck has adopted it.
Respect a documented working-language override. Apply any valid `ste_output: false` exception only to its idea.

Outside an idea, read `../parley-deck/references/STE100.md`.
If absent, use `skills/parley-deck/references/STE100.md` from the same package version.
Preserve all Appendix B exemptions, including quotations, code, required syntax, and tool output. Apply STE to the surrounding prose.

Preserve ticket IDs, audience tags, `[NFR]`, required headings, and the `n/a (reason)` syntax. Keep Gherkin keywords (`Given`, `When`, `Then`) and `Verify:` commands exact. Apply STE to the clauses and ticket prose.

## When to use this skill

Use it when:

- A Parley idea needs a backlog from `parley-deck/ideas/<slug>/FINAL.md`.
- Business readers need to understand the backlog and AI implementers need explicit assumptions.
- Canonical files must survive a tracker migration.
- Parallel implementers need an explicit `files` boundary for each ticket to avoid collisions.

Skip this skill for temporary notes. Also skip it when the tracker is authoritative and the team has no canonical-file requirement.

## File layout

The `tickets/` paths follow the epic hierarchy.

```text
tickets/<epic-slug>/epic.md
tickets/<epic-slug>/<story-slug>/story.md
tickets/<epic-slug>/<story-slug>/<subtask-slug>/subtask.md
```

The authoritative design stays in Parley.

```text
parley-deck/ideas/<slug>/00-prompt.md       # problem + participants (epic seed)
parley-deck/ideas/<slug>/FINAL.md           # authoritative design / spec
parley-deck/ideas/<slug>/IMPLEMENTATION.md  # implementation state + validation
```

The package contains three templates and two readiness tools.

```text
skills/parley-tracker/templates/epic.md     # filled, self-passing exemplars
skills/parley-tracker/templates/story.md
skills/parley-tracker/templates/subtask.md
skills/parley-tracker/bin/validate.js       # readiness gap-scan / lint
skills/parley-tracker/bin/claim.js          # gap-scan-gated claim
```

Each template passes validation with exit 0. Copy the template for the ticket type. Replace every example value. This includes the ID, title, prose, and `SLUG`, `REVISION`, `AGENT-ID`, and `COMMIT-SHA` markers.

Keep each required slot. Use `n/a (reason)` where applicable. An unreplaced `<...>` placeholder fails validation and blocks readiness.

## One file, three audiences

Keep one file per ticket. Give it YAML frontmatter and one body with sections for all three audiences.

- **`## At a glance`** is the only required cross-audience block. Use two to four lines. Give the outcome, scope, and completion condition one sentence each. Include any constraint that materially changes the outcome. A stakeholder may read only this block.
- **`## [B] Business`** — value, who benefits, why now, the success indicator.
- **`## [T] Technical`** — systems touched, interfaces, constraints, NFRs.
- **`## [A] Agent directives`** gives self-contained scope, explicit `Do` and `Do not` instructions, and the assumption policy. Include at least one `Do not` constraint.

A human can read the relevant tag. An AI agent reads all three sections and the frontmatter. A tool may filter by tag for display. Keep the file whole.

### Frontmatter metadata schema

The schema defines the machine contract. See "Generic field schema → tracker mapping" for tracker-specific mappings.

```yaml
---
id: E-001 | S-001 | T-001          # immutable, never reused; tracker-stable
type: epic | story | subtask
title: <imperative, <=80 chars>
parent: <id or n/a>                # epic has none; story -> epic; subtask -> story
status: draft | ready | in-progress | review | done | blocked | paused | dropped
assignee: <human | agent:<agent-id> | n/a>
priority: p0 | p1 | p2 | p3
labels: [domain:<x>, nfr:<y>]      # free-form tags; map to tracker labels/components
estimate: <points or n/a>          # optional
files: [<path-or-glob>]            # the parallelism boundary; AI scopes its reads to these
apis: [<openapi/doc ref> | n/a]    # interface contracts the work must honor
arch: [<doc ref> | n/a]            # architecture references
worktree: n/a | { path, branch, base }   # set when this item is built in an isolated worktree
dod: [AC-1, AC-2]                  # Definition of Done = checklist of AC ids (not prose)
mirror-owned: [status, assignee]   # only these fields may be written back on --pull
canonical_source: parley-deck/ideas/<slug>/FINAL.md@<revision>   # design source + revision
tracker: { provider: generic, external_id: <filled-after-create>, url: <filled-after-create> }
---
```

Rules:

- Keep `id` immutable. Never reuse it, even after `dropped`.
- Include all template fields required by `validate`. Identity and state fields are `id`, `type`, `title`, `status`, `parent`, `assignee`, `priority`, and `labels`. Scope and evidence fields are `files`, `apis`, `arch`, `worktree`, `dod`, `mirror-owned`, and `canonical_source`. Give each required slot a value or, where allowed, an explicit `n/a (reason)`. Prefer an explicit `n/a (reason)` to silent omission of a slot. A story or subtask needs a populated `canonical_source` and cannot use `n/a`.
- Use only schema fields in the canonical file. Put tracker-specific fields in an optional projection plugin.
- `parent` must resolve to an existing ticket file (or `n/a` for an epic).

### Body skeleton

```markdown
# <title>

## At a glance            # MANDATORY 2-4 lines, all audiences: outcome · scope · done-when

## [B] Business           # value, who benefits, why now, success indicator
## [T] Technical          # systems, interfaces, constraints, NFRs
## [A] Agent directives   # self-contained scope, explicit Do / Do not, assumption policy

## Acceptance criteria    # AC-1..AC-N, audience-tagged; Gherkin or measurable + Verify
## Definition of Done / Verification  # one checkbox per AC: - [ ] AC-1 (Verify: <cmd>) — <commit-sha>
## Non-goals              # explicit out-of-scope (prevents AI scope creep)
## Dependencies / blocks  # ticket ids and reasons
## Open questions         # each tagged [needs:business|technical|decision]
```

## Acceptance criteria (hybrid, audience-tagged, id'd)

Give each criterion an `AC-N` ID. Add one or more audience tags from `[B]`, `[T]`, and `[A]`. Choose its form by type.

- **Behavioural criteria.** Write one `Given / When / Then` scenario per `AC-N`. Keep implementation details that business readers cannot understand out of `Given`. Put those details in `[T]` and reference that section.
- **Non-functional criteria.** For performance, security, availability, or reliability, add `[NFR]` to the audience tag. Use `<measurable statement with a number>. Verify: <single command>`. Give agents and reviewers one command they can run. Rewrite an NFR without a command. The validator requires a non-empty command for each `[NFR]` and each supplied `Verify:` line.

Required categories for any story or subtask:

- At least one **happy-path** behavioural AC.
- At least one **edge / error / offline** AC — or an explicit `n/a (reason)`.
- If the item affects performance, security, or availability, include a measurable NFR bullet with `Verify:`. Never leave a required NFR implicit.

Review the audience tags. A story with only `[T]` criteria can lack stated business value. A story without `[A]` criteria can lack agent instructions.

The templates contain complete examples.

```markdown
## Acceptance criteria
- AC-1 [A][T] Given <initial state>, When <action>, Then <observable result>.
- AC-2 [A][T] Given <error/edge state>, When <failure action>, Then <observable fallback>.
- AC-3 [T] Measurable: <statement with a number>. Verify: `<single command>`.
```

## No-assumption gap-scan (tool-enforced)

Run the gap-scan before you claim a ticket. The validator runs every check and reports all errors together.

1. Supply frontmatter that the validator can parse. Exit 0 requires all checks below to pass.
2. Populate `id`, `type`, `title`, `status`, and `parent`. Use `n/a` for an epic's parent. Each `dod` entry must identify an existing `AC-N`.
3. Supply `assignee`, `priority`, `labels`, `worktree`, and `mirror-owned` with values or explicit `n/a`. Populate `canonical_source` for stories and subtasks. An epic may use `n/a`.
4. Use valid `type` and `status` values. Use a valid `priority` when set.
5. Supply a value or explicit `n/a` for each of `files`, `apis`, and `arch`.
6. Remove `<...>` placeholders from all required fields, acceptance criteria, and the `At a glance`, `[B]`, and `[T]` sections. Where applicable, a slot may contain an explicit `n/a (reason)`.
7. Fill `At a glance`, `[B] Business`, and `[T] Technical`. The validator accepts `n/a (reason)`, typically for a subtask's business section.
8. Fill `[A] Agent directives` with at least one `Do not` constraint.
9. Give each AC an audience tag and a Gherkin scenario or a measurable bullet with a non-empty `Verify:` command. Each `[NFR]` requires that command.
10. Include at least one happy-path AC. Include at least one edge, error, or offline AC, or state `n/a (reason)` for that category.

On failure, return `BLOCKED: <failing check>` or add a question under `Open questions` with `[needs:business|technical|decision]`. Never guess.

The ticket commands enforce readiness.

- `bin/claim.js` runs the gap-scan before it sets `status: in-progress`. On failure it prints `BLOCKED:`, exits non-zero, and leaves the file intact.
- For a whole-tree scan, run `validate --strict --dir <tickets-dir>` or `--strict <glob>` with the sibling tickets. Use `--strict --dir` for backlog readiness. This checks each parent against an existing file. Single-file `validate <ticket.md>` checks only the syntax of a non-empty parent reference other than `n/a`.

Both commands run on modern Node without dependencies. Use `node bin/validate.js <ticket>` or `node bin/claim.js --assignee <who> <ticket>`.

## Definition of Done = AC-id checklist

The `dod` field lists the AC IDs that must pass. Use a checklist of AC IDs for each ticket type. Never use prose for the checklist entries.

- **Epic.** All child stories must be `done`. All epic ACs must pass `Verify:`. The epic cannot be complete if its diff contains a commit outside the stated scope.
- **Story.** All ACs must pass `Verify:` and `validate` must exit 0. Release the claim with `status: review`. All linked subtasks must be `done`.
- **Subtask.** All ACs must pass `Verify:` and `validate` must exit 0. Tests must pass on the integration branch. Check each `dod` box with its commit reference.

### The `## Definition of Done / Verification` checklist (recordable completion)

Add `## Definition of Done / Verification` to every ticket body. Give each AC a checkbox with its `Verify:` command and evidence commit.

```markdown
## Definition of Done / Verification
- [ ] AC-1 (Verify: <cmd>) — <commit-sha>
- [ ] AC-2 (Verify: <cmd>) — <commit-sha>
```

All three templates include the checklist for their ACs. Copy the checklist. Fill `<cmd>` and `<commit-sha>` as each AC passes. Mark each box only when the work lands. Never mark it in advance.

### Verification integrity (§15)

Keep the AC ID, `Verify:` command, and commit in the checklist.
A check mark records the implementer's report. For a Parley verdict, apply live `COOPERATION.md` §15.
Only a non-owner may give that verdict.
For `PRIMARY`, quote the command you ran, the inputs at that commit, and the relevant output.
You can also quote the relevant passage of an authoritative record with its stable locator.

## Quality and decomposition

- Use INVEST for stories. A story must be Independent, Negotiable, Valuable, Estimable, Small, and Testable. Independence permits parallel work. Keep each story within an agent's context and provide clear assertions.
- Split an epic into vertical stories. Each delivers one observable, independently valuable end-to-end behaviour. A subtask divides one story into technical work that is practical to implement and review. Only its parent story delivers independent end-to-end value. Give each subtask a disjoint `files` set to prevent conflicts during parallel work. A per-subtask worktree can enforce that boundary.
- The readiness check rejects "improve", "support", "handle", or "integrate" alone without an observable criterion. It also rejects tickets with missing `[A]` directives, missing NFR commands, or blank required slots. Rewrite tickets that fail either check. Never mark them `ready` before the rewrite.

Decomposition discipline:

- Use one epic per coherent business outcome. Never create an epic per technical layer.
- Use one vertical, end-to-end story per independently valuable, user-visible behaviour.
- Split a story into technical subtasks with disjoint file scopes for implementation and review.
- Give each AI-assigned ticket a `canonical_source` path and revision, `files`, test expectations, and the assumption policy. Include `apis` and `arch` or `n/a`.

## FINAL.md → tracker mapping

`FINAL.md` is authoritative for design. Tickets are authoritative for work state. These responsibilities do not overlap.

```text
idea 00-prompt problem + non-goals      ->  epic [B] Business + Non-goals
FINAL.md design / value streams         ->  stories (one per observable behaviour)
FINAL.md observable acceptance criteria ->  story acceptance criteria
FINAL.md context / orientation          ->  [T] Technical + AI references (files/apis/arch)
FINAL.md known risks / de-risking       ->  story risks, ask-before rules, NFR ACs
IMPLEMENTATION.md plan / checklist       ->  subtasks
review-consensus deferred follow-ups     ->  follow-up tickets
FINAL.md open questions                  ->  Open questions [needs:...] (promoted to tickets only when a decision unblocks work)
```

Minimum created set for one idea:

```text
1 epic     : the idea's outcome
N stories  : one per observable behaviour / acceptance-criterion cluster
M subtasks : one per implementation boundary, migration, test suite, or docs task
```

## Generic field schema → tracker mapping (with graceful degradation)

Each tracker mirror supports these minimum fields.

```text
id, type, title, status, assignee, parent, labels, priority
```

Keep `files`, `apis`, `arch`, `nfr`, `dod`, `worktree`, and `canonical_source` in the file. Mirror each field only where the target supports it. The connector maps the neutral fields to the tracker.

```text
neutral          ->  typical tracker concept
-----------------    ----------------------------------
type             ->  issue type (epic / story / sub-task / task)
status           ->  workflow status / state column
assignee         ->  assignee / owner
parent           ->  epic link / parent issue / parent card
labels           ->  labels / components / tags
priority         ->  priority field
title/body       ->  summary + description (audience sections concatenated)
acceptance crit. ->  description block or a checklist field
dod              ->  checklist (project AC titles, not opaque ids, for tracker UIs)
files/apis/arch  ->  custom field if supported, else folded into description
```

If the tracker lacks `files`, `apis`, or `worktree`, append those values to its description or omit them from the mirror. Preserve every value in the canonical file.

## Vendor-neutrality and the opt-in connector

This package ships two ticket commands, `bin/validate.js` and `bin/claim.js`. File-to-tracker sync and `--pull` require a separate connector.

- This skill defines decision rules and emits a Markdown file with a neutral JSON or YAML representation of its frontmatter.
- Enable a separate connector to create or update live tracker records through MCP, REST, or CLI. The core skill must never perform authentication or hold credentials.
- A projection plugin may add native fields such as sprint or cycle to the mirror. Keep tracker-specific fields in the mirror and outside the canonical file.

## Relationship to Parley Deck core

This add-on defines tracker mirrors. A core protocol change requires a separate §7 idea.

External trackers are mirrors. A tracker ticket cannot override `FINAL.md`. Return requirement changes through a Parley round, an inbox escalation, or a new idea.

This skill defines the three-audience template, schema, hybrid ACs, readiness scan, and Definition of Done. It also defines the design and tracker mappings and the connector boundary.

## Pitfalls

- Restrict `--pull` to `mirror-owned` fields. Never copy a comment or status edit into the file outside that rule. Report differences in fields outside `mirror-owned` as conflicts.
- Use `At a glance` for constraints that affect the outcome. Audience tags support filtered views.
- Run the gap-scan inside `claim`. Refuse `in-progress` on failure.
- Use measurable bullets with `Verify:` for all NFRs, including performance and security. A Gherkin `Then` without a machine-checkable assertion produces a lint warning.
- Distinguish likely or allowed files from required edits in `[A]`. Leave room for a better implementation within scope.
- Keep the neutral schema stable. Put tracker-specific structure in the projection.

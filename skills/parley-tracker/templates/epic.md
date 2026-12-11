---
id: E-001                          # immutable, never reused
type: epic
title: "Author tickets any tracker and any AI implementer can act on"  # imperative, <=80 chars
parent: n/a                        # an epic has no parent
status: draft                      # draft | ready | in-progress | review | done | blocked | paused | dropped
assignee: n/a                      # human | agent:AGENT-ID | n/a
priority: p1                       # p0 | p1 | p2 | p3
labels: [domain:tracker]           # free-form tags; mapped to tracker labels/components
estimate: n/a
files: [tickets/]                  # the parallelism boundary; AI scopes its reads to these
apis: [n/a]                        # interface/contract refs, or n/a
arch: [parley-deck/ideas/SLUG/FINAL.md]   # architecture refs, or n/a
worktree: n/a                      # epics are not built in a single worktree
dod: [AC-E1, AC-E2, AC-E3]         # Definition of Done = checklist of AC ids
mirror-owned: [status, assignee]   # only these fields are written back on --pull
canonical_source: parley-deck/ideas/SLUG/FINAL.md@REVISION
tracker: { provider: generic, external_id: n/a, url: n/a }   # filled after create
---

# Author tickets any tracker and any AI implementer can act on

<!-- This complete example passes validation. Copy the file. Replace every example value, including the ID, title, SLUG, REVISION, AGENT-ID, COMMIT-SHA, and prose. A remaining <...> placeholder fails validation and blocks readiness. -->

## At a glance
<!-- MANDATORY 2-4 lines, all three audiences. Surface any constraint that materially alters the outcome. -->
Business readers, technical readers, and AI agents can use the same tickets.
The child stories and subtasks contain the implementation work.
The epic is complete when every child story is done and all epic acceptance criteria pass.

## [B] Business
Delivery teams and stakeholders use these tickets to track work. Missing requirements waste implementers' time. Each ticket must pass readiness validation before work starts.

## [T] Technical
The work affects the `tickets/` tree and its tracker mirror. Keep canonical files vendor-neutral. Security and privacy are n/a because the files contain no credentials. Performance and reliability are n/a. This add-on defines the ticket rules.

## [A] Agent directives
Implement the work in child stories and subtasks. Keep child tickets' `files` sets disjoint for parallel work. Do not implement ticket mechanics in the core protocol. Do not let a tracker edit override the canonical file.

If a required behaviour, schema, or interface is missing, stop. Ask through the configured Parley or tracker channel. Never invent the missing information.

## Acceptance criteria
<!-- Give each AC-N an audience tag. Use Gherkin for behaviour. Use a measurable bullet and Verify: for an NFR. Tag at least one AC [B] to state the business value. -->
- AC-E1 [B][T] Given every linked story is `done`, When reviewers check the epic, Then each epic `Verify:` passes and the epic is `done`.
- AC-E2 [B][T] Measurable: 100% of ready child tickets pass readiness validation.
  Verify: `node skills/parley-tracker/bin/validate.js --strict --dir tickets`
- AC-E3 [T][NFR] Measurable: one command validates the whole tree.
  Verify: `node skills/parley-tracker/bin/validate.js --strict --dir tickets`
- AC-E4 [T] Edge/error: validation rejects a child ticket with a remaining placeholder. Verify: `node skills/parley-tracker/bin/validate.js tickets/example/epic.md`

## Definition of Done / Verification
<!-- Check each AC when it passes. Record its verification commit. -->
- [ ] AC-E1 (Verify: every child story `done`) — COMMIT-SHA
- [ ] AC-E2 (Verify: `node skills/parley-tracker/bin/validate.js --strict --dir tickets`) — COMMIT-SHA
- [ ] AC-E3 (Verify: `node skills/parley-tracker/bin/validate.js --strict --dir tickets`) — COMMIT-SHA
- [ ] AC-E4 (Verify: `node skills/parley-tracker/bin/validate.js tickets/example/epic.md`) — COMMIT-SHA

## Non-goals
- No tracker credentials or live API calls in the canonical files.
- Use one epic per business outcome. Keep technical layers within that epic.

## Dependencies / blocks
- blocks S-001 (the stories cannot be `done` before the epic closes)
- blocked-by n/a

## Open questions
- [needs:decision] Which tracker is the mirror for this epic?
- [needs:business] Who signs off the success indicator?

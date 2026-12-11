---
id: T-001                          # immutable, never reused
type: subtask
title: "Add a claim command that gates on the readiness scan"   # imperative, <=80 chars
parent: S-001                      # the owning story id
status: draft                      # draft | ready | in-progress | review | done | blocked | paused | dropped
assignee: n/a                      # human | agent:AGENT-ID | n/a
priority: p1                       # p0 | p1 | p2 | p3
labels: [domain:tracker]
estimate: n/a
files: [skills/parley-tracker/bin/claim.js]   # the parallelism boundary; keep disjoint from sibling subtasks
apis: [n/a]
arch: [n/a]
worktree: n/a                      # or { path: PATH, branch: BRANCH, base: BASE-COMMIT }
dod: [AC-1, AC-2, AC-3]            # Definition of Done = checklist of AC ids
mirror-owned: [status, assignee]
canonical_source: parley-deck/ideas/SLUG/FINAL.md@REVISION
tracker: { provider: generic, external_id: n/a, url: n/a }   # filled after create
---

# Add a claim command that gates on the readiness scan

<!-- This complete example passes validation. A subtask has a disjoint technical scope. Its parent story supplies the end-to-end business value. Copy the file. Replace every example value, including the ID, title, SLUG, REVISION, AGENT-ID, COMMIT-SHA, and prose. A remaining <...> placeholder fails validation and blocks readiness. -->

## At a glance
<!-- MANDATORY 2-4 lines, all three audiences. Surface any constraint that materially alters the outcome. -->
The claim command must run the readiness scan before it writes a claim.
The change adds one command and preserves the templates and schema.
The command must claim a passing ticket and exit non-zero for a failing ticket.

## [B] Business
n/a (this subtask enables parent story S-001 and has no standalone business value)

## [T] Technical
Implement the claim command for the parent story. Reuse the validate module's single-file check. On success, write `status: in-progress` and the assignee. On failure, exit non-zero without a write.

State each applicable NFR explicitly. The command uses one invocation and no network access. Tracker projection, locking servers, and claim expiry are outside scope.

## [A] Agent directives
The canonical source is `parley-deck/ideas/SLUG/FINAL.md@REVISION`. Run the gap-scan before a claim. Return `BLOCKED: <slot>` for a missing required slot. The list of likely allowed files is not exhaustive.

- `skills/parley-tracker/bin/claim.js`

Do not modify `skills/parley-tracker/bin/validate.js`.
Do not modify `skills/parley-tracker/templates/`. Keep at least one explicit prohibition.

- Raise an Open question before changing a public API or interface.
- Raise an Open question before changing a stored schema.
- If you expand the `files` scope beyond this subtask, record the change in `IMPLEMENTATION.md`.
- Do not weaken validation or security behaviour. If a required behaviour is undefined, stop. Ask for the missing requirement. Never invent the behaviour.

## Acceptance criteria
<!-- Give each AC-N an audience tag. Use Gherkin for behaviour. Use a measurable bullet and Verify: for an NFR. Include at least one happy-path AC. Include at least one edge or error AC, or state n/a with a reason. -->
- AC-1 [A][T] Given a ticket passes readiness, When claim runs, Then it writes in-progress status and the given assignee.
- AC-2 [A][T] Given a ticket fails readiness, When claim runs, Then it exits non-zero without a write (error path).
- AC-3 [T][NFR] Measurable: the subtask's tests pass on the integration branch.
  Verify: `node --test "skills/parley-tracker/bin/*.test.js"`

## Definition of Done / Verification
<!-- Check each AC when it passes. Record its verification commit. -->
- [ ] AC-1 (Verify: claim writes the file on a passing ticket) — COMMIT-SHA
- [ ] AC-2 (Verify: claim refuses and exits non-zero on a failing ticket) — COMMIT-SHA
- [ ] AC-3 (Verify: `node --test "skills/parley-tracker/bin/*.test.js"`) — COMMIT-SHA

## Non-goals
- No tracker projection or live API write in this subtask.

## Dependencies / blocks
- blocked-by n/a
- blocks S-001 (the parent story's claiming capability depends on this command)

## Open questions
- [needs:technical] Should claim also stage the file, or only write it?

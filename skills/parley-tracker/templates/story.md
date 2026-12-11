---
id: S-001                          # immutable, never reused
type: story
title: "Claim a ticket with a readiness gate to prevent duplicate work"   # imperative, <=80 chars
parent: E-001                      # the owning epic id
status: draft                      # draft | ready | in-progress | review | done | blocked | paused | dropped
assignee: n/a                      # human | agent:AGENT-ID | n/a
priority: p1                       # p0 | p1 | p2 | p3
labels: [domain:tracker, nfr:reliability]
estimate: n/a
files: [skills/parley-tracker/bin/claim.js]   # the parallelism boundary; AI scopes its reads to these
apis: [n/a]
arch: [parley-deck/ideas/SLUG/FINAL.md]
worktree: n/a                      # or { path: PATH, branch: BRANCH, base: BASE-COMMIT }
dod: [AC-1, AC-2, AC-3]            # Definition of Done = checklist of AC ids
mirror-owned: [status, assignee]
canonical_source: parley-deck/ideas/SLUG/FINAL.md@REVISION
tracker: { provider: generic, external_id: n/a, url: n/a }   # filled after create
---

# Claim a ticket with a readiness gate to prevent duplicate work

<!-- This complete example passes validation. A story is a vertical slice with one observable, independently valuable end-to-end behaviour (INVEST). Copy it. Replace every example value, including the ID, title, SLUG, REVISION, AGENT-ID, COMMIT-SHA, and prose. A remaining <...> placeholder fails validation and blocks readiness. -->

## At a glance
<!-- MANDATORY 2-4 lines, all three audiences. Surface any constraint that materially alters the outcome. -->
The author must be able to claim a ready ticket without duplicate work.
One claim runs the gap-scan and records the status and assignee.
A second claim on an in-progress ticket must fail with a non-zero exit.

## [B] Business
As an author, I want to claim a ticket, so that two implementers never build the same thing. Parallel work then costs one implementation per ticket. Success means zero duplicate claims after enforcement.

## [T] Technical
The claim command updates status and assignee in the canonical ticket. It reuses the validation scan as its gate. Validation must exit 0 before the command writes one atomic frontmatter edit. State each non-functional requirement explicitly.
- The gate runs in one command without network access.
- Security / privacy: n/a (no credentials).
- Accessibility: n/a (no UI).
- A refused claim prints the failing check.
- If the scan fails, the command refuses the claim and exits non-zero.

## [A] Agent directives
The canonical source is `parley-deck/ideas/SLUG/FINAL.md@REVISION`. Read the whole ticket before a claim. Run the gap-scan. If a required slot has neither a value nor `n/a`, refuse the claim with `BLOCKED: <slot>`.

The likely allowed file is below. Other files may be relevant.

- `skills/parley-tracker/bin/claim.js`

Do not modify `skills/parley-tracker/templates/`. Use the validate module for the contract and FINAL for the architecture. Existing tests are in `skills/parley-tracker/bin/validate.test.js`. Similar prior work is n/a. If a required endpoint, schema, UX state, or error behaviour is missing, stop. Ask through the configured Parley or tracker channel.

## Acceptance criteria
<!-- Give each AC-N an audience tag. Use Gherkin for behaviour. Use a measurable bullet and Verify: for an NFR. Tag at least one AC [B] to state the business value explicitly. Include at least one happy-path AC. Include at least one edge, error, or offline AC, or state n/a with a reason. -->
- AC-1 [B][A][T] Given an unclaimed ticket passes the gap-scan, When an author claims it, Then the file records in-progress and that assignee.
- AC-2 [A][T] Given another assignee has an in-progress ticket, When an author attempts a second claim, Then the command refuses without edits (error path).
- AC-3 [T][NFR] Measurable: claiming runs the readiness scan and exits non-zero on failure.
  Verify: `node skills/parley-tracker/bin/claim.js --assignee me skills/parley-tracker/templates/story.md`

## Definition of Done / Verification
<!-- Check each AC when it passes. Record its verification commit. -->
- [ ] AC-1 (Verify: claim succeeds on a passing ticket) — COMMIT-SHA
- [ ] AC-2 (Verify: claim refused on an in-progress ticket) — COMMIT-SHA
- [ ] AC-3 (Verify: `node skills/parley-tracker/bin/claim.js --assignee me ...`) — COMMIT-SHA

## Non-goals
- The claim uses a file edit. A locking server and distributed coordination are outside scope.

## Dependencies / blocks
- blocked-by T-001 (the claim command must ship first)
- blocks S-002 (downstream stories assume claiming is enforced)

## Open questions
- [needs:technical] Should a stale in-progress claim auto-expire?
- [needs:business] Who may override a claim held by another assignee?

# Changelog

## 2.23.0 (2026-12-13)

- This package is the companion to Parley Deck CLI 1.58.0.
- The skill instructions and bundled protocol snapshot stay the same.
- For the manual membership record, see the [CLI changelog](https://github.com/feci/parley-deck-cli/blob/main/CHANGELOG.md#1580--2026-12-13).

## 2.22.0 (2026-12-12)

- The five companion skills apply ASD-STE100 Issue 9 inside and outside Parley ideas. Interface copy and buyer-facing bid text retain their domain language.
- Each add-on connects Parley verdicts to live `COOPERATION.md` §15. Design evidence tiers and bid proof levels retain their definitions.
- The core skill lists the five companions and when to load each one.
- Tracker templates use separate outcome, scope, and completion sentences. The tracker skill identifies the separate connector required for sync.
- The worktree skill uses the package version and explains the missing-directory diagnostic. The bidding trigger applies to any agent.
- The worktree skill guards local and remote branch deletion with `git merge-base --is-ancestor` and `&&`. It also corrects the `git branch -d` explanation for branches with an upstream.

## 2.21.0 — 2026-10-31

- Document `participant-failure-v3` for new ideas: participants are optional, and one usable organizer or implementer holder keeps an idea alive.
- Permit zero independent reviewers only after proved automatic exclusion. The organizer closes with green checks and records `independent review: none`; a missing review is never a pass.
- Keep saved v1/v2 behavior, the no-retry exhaustion rule, the succession order, and all filed positions.
- Keep the 20,000-byte core limit by a pointer to existing retry references. Companion CLI is 1.57.0. Core 2.21.0 is staged from 2.20.0 for attended publication.

## 2.20.0 — 2026-10-29

- Document v2 native exhaustion, immediate suppression, owner-order succession, and successor-owned execution records.
- Preserve saved policies, independent review, exact predecessor bytes, and all filed positions.
- Explain exact Codex JSON support, Zcode provenance limits, machine-only private capture, and account-alias scope.
- Apply the signed protocol hunks within the existing skill and packet limits. Core publication remains owner-only.

## 2.19.0 — 2026-10-13

- Adopt ASD-STE100 Issue 9 for new English protocol prose. Add an on-demand working summary and a short skill pointer.
- Preserve verbatim source quotes, including non-English quotes. Define adoption, per-idea exceptions, and advisory style review.
- Keep the 20,000-byte core limit. Companion CLI is 1.55.0. Core 2.19.0 is staged from 2.18.0 for attended publication.

## 2.18.0 — 2026-10-09

- Align goal-check guidance with track/configuration deadlines and the existing bounded
  retry path, including protected checkers without widening membership authority.
- Preserve fail-closed goal and current-tree evidence requirements. Companion CLI 1.54.0
  adds an attended durable declaration for narrow legacy unknown history; activation is
  a separate owner action. Core 2.18.0 is staged from 2.17.0 for attended publication.

## Unreleased

## 2.17.0 — 2026-10-09

- Permit one independent model-diverse reviewer only after validated automatic history
  proves the causal reviewer loss; reuse the same predicate before membership commit
  and during review/goal/auto-close. Marker-only exclusions remain attended.
- Keep current signers, retained dissent, strict clean review, reservations, goal-check
  freshness and independent current-tree acceptance evidence binding.
- Scope the default streaming stall to300s for eligible participant-failure steps;
  supervise headless signoffs, preserve two-attempt accounting and declared buffering.
  Zcode/default Claude text output now truthfully declare buffering.
- Compact protocol/skill guidance without raising size caps or changing the applicability
  map. Windows CLI remains experimental; CLI WinGet stays held.

## 2.16.0 — 2026-10-09

- New ideas use two-attempt participant-failure exclusion through the existing
  quota_auto_exclude knob. Saved quota-only policies keep their behavior and hashes.
- Dropout is permanent within the idea, with retained dissent and private failed-output
  evidence. Restarts and changed run IDs do not replenish the retry slot.
- Existing protected-role, usable-floor and precommit review/diversity gates remain:
  auto_implement 3→2 still blocks with only one independent reviewer.
- Repair blocked-kickoff diagnostics and kickoff notice crash replay.
- Windows CLI remains experimental; CLI WinGet stays held. Aliased-deck and D6
  accounting limits remain. Legacy quota native-positive waiver is unchanged.

## 2.15.0 — 2026-10-08

### Accepted release limitations

1. **Kickoff blocking escalation (R8-MINOR-1).** If the kickoff quota decision
   would leave fewer than two usable participants or excludes a protected role,
   an absent or unwritable `parley-deck/inbox/` prevents the blocking note from
   being saved. The command still stops without applying the exclusion or
   creating an idea, but prints only the file error rather than the candidates
   and arithmetic. Keep a writable inbox directory, including in a fresh clone,
   until this is fixed in the follow-up.
2. **Kickoff notice crash window (R8-NIT-1).** A process crash after writing the
   kickoff run manifest and before publishing its notice can leave the notice
   permanently absent. The kickoff record, marker, status and organizer brief
   still show the exclusion. This case was identified by source review; no crash
   was injected. Mid-idea receipt/replay behavior is unchanged.
3. **Aliased decks and plain edits (R8-NIT-2).** On a symlinked deck, a plain
   `participants:` edit or confirmed exclusion counts as a manual revision and
   requires a physical deck path even when `quota_auto_exclude` is false.
   Until that path is restored, the pending edit blocks all signers and driving.
   Disabling the policy again does not resolve this case; the generic diagnostic's
   suggestion to do so is inapplicable.

Follow-up: [quota-kickoff-reporting-and-alias-guidance](https://github.com/feci/parley-deck-cli/blob/main/parley-deck/ideas/quota-kickoff-reporting-and-alias-guidance/00-prompt.md).

### Changes

- Windows CLI 1.51.0 is known broken for new idea creation: `parley run` fails
  at kickoff directory sync with "Access is denied", including policy-off launches.
  The same directory-sync failure prevents driving/signing ideas with enabled
  mid-idea quota scope and affects manual imports, owner revisions and transitions.
  Legacy ideas without quota records skip these new paths. Windows CLI assets remain
  experimental and CLI winget is held. The affected sites and CI evidence are handed
  to the unmerged `windows-portability` branch/idea; its current design does not
  promise to restore these operations. The skill installer is a separate artifact.
- Symlinked deck/idea scopes are explicitly refused where quota leases or scoped
  integrity escalations are required; enabled mid-idea creation refuses before writes.
  Use a physical `parley-deck` directory or disable `quota_auto_exclude` for ordinary
  driving. Legacy, policy-off and kickoff-only ordinary driving keep their prior
  behavior; manual/owner revisions still require a physical scope. Workspace ancestor
  aliases, including macOS `/tmp`, remain supported.
- Document both stages of per-idea quota exclusion, immutable membership and recovery.
- Owner-edited notices never gate membership; publication failures remain diagnostics.
  Disclose policy-off join/signoff, decline, manual catch-up and frozen-final behavior,
  with round-1 joins/returns restored to plain edits. Committed owner answers remain
  authoritative after later inbox edits; the initial binding still checks working copies.
- Disclose the owner-accepted native-zcode limitation: auto-exclusion may not fire on real
  native output; unrecognized failures use the owner-confirmed path. Native-positive
  evidence is waived for this release. Capture is not automatic; keep an ordinary failed
  run's private, unscrubbed per-agent stderr.log in place, never copy or commit it. The
  `quota-zcode-native-exhaustion-capture` follow-up in parley-deck-cli requires a verified
  scrubbed native exhaustion before grammar changes.

## 2.14.0 — 2026-09-25

Ships alongside `parley-deck-cli` 1.50.0.

- Document the owner-designated implementer in the protocol core: a per-idea
  `implementer:` field in `00-prompt.md` plus an optional standing
  `[defaults].default_implementer` in the layered agents config, one resolution chain
  (re-entry pin → per-idea designation → global default → existing fallback),
  fail-closed validity gates (an empty, ineligible or malformed value blocks any run
  that reaches an implementer, review-round, goal-check or fix-up action and is never
  trimmed or repaired), the designated-implementer liveness gate with its three
  recorded exits, and the shipped UNSET product default. The hunks stay byte-identical
  across all three COOPERATION.md copies (§0, §4.0, §4 Phase 4/5, §9.0, §10).
- State the amended Phase-5 implementer-resolution chain in the roster/protocol
  reference.
- `compatibility.json`: skillVersion 2.14.0, recommendedCli `>=1.50.0` (the documented
  mechanism ships in CLI 1.50.0).

## 2.13.0 — 2026-09-24

Ships alongside `parley-deck-cli` 1.49.0.

- Slim the installable SKILL.md core to a byte-capped quickstart (17.8 KB, under the
  20 KB cap) and relocate the detailed material into reference files the core points
  at (artifact templates, headless launch, roster and protocol), reducing organizer
  read-in cost while the ratified protocol hunks stay byte-identical across all three
  COOPERATION.md copies.
- Document `parley wait` in the core, including the `--json` stream contract: stdout
  carries the `{notes?, digest}` envelope on exits 0/3/4, terminal status goes to
  stderr, and exit 1 emits no envelope; notes addressed to the user but not yet
  evaluated are listed and flagged in the digest.
- Carry the permissive §9.0 audience/brief sentence in the portable protocol snapshot
  so manual facilitators see the same rule the CLI renders.
- Recommend CLI >= 1.49.0 in `references/compatibility.json` (the core now documents
  `parley wait`, which ships in that release); installer behavior is unchanged.
- Add-on payload manifests regenerated; `npm test` and `prepack` gate them as before.

## 2.12.1 — 2026-09-18

- Fix three macOS-specific filesystem tests that failed in Linux release CI by
  explicitly limiting firmlink and `chflags` cases to macOS. The immutable-file
  fixture now checks that `chflags` actually succeeded.
- Run the full test suite on macOS before the Linux job tests and builds Windows
  portable assets, retaining automated coverage of those platform-specific cases.
- Installer behavior and the cooperation protocol are unchanged from 2.12.0.

## 2.12.0 — 2026-09-18

Ships alongside `parley-deck-cli` 1.48.0.

- Synchronize the portable protocol snapshot with the CLI's bootstrap protocol: automated
  completion requires independent current-tree evidence and an available goal checker.
- Teach manual facilitators to obtain live protocol context and record its attestation
  through `parley protocol packet`. Full context stays the default; optimized packets are
  experimental. Renderer refusal stops the launch; unavailable renderers use a disclosed
  full-live-source fallback.
- Run the portable builder through Node directly so Windows hosts do not need to execute a
  `.cmd` shim without a shell.
- Preserve the installer targets and existing add-on payloads. This release does not claim
  completion of the empirical audit or measured efficiency gains.

## 2.11.0 — 2026-08-29

See the [published release notes](https://github.com/feci/parley-deck-skill/releases/tag/v2.11.0)
for this earlier release; its detailed entry was not added to this changelog at publication.

## 2.10.0 — 2026-08-21

Ships alongside `parley-deck-cli` 1.46.0 and the `protocol-and-skill-audit` idea it closes.

### Fixed — `status` no longer misdirects a source deck

`kimi-1/F4`. Nothing in the package read `protocolRole`, so on a deck whose role is `source` — the
one place where the packaged protocol copy is by definition the **older** one
(`COOPERATION.md:839-840`) — `status` recommended *"Review the local COOPERATION.md changes before
adopting packaged protocol updates."* Following that advice there means treating an older snapshot
as an update to the newer live protocol.

`inspectProject` now resolves `protocolRole`, and `recommendedActions` branches on it. A `source`
deck is told the difference is expected and **not** to adopt. Consumer advice is unchanged, and a
deck with **no** recorded role keeps the conservative wording rather than guessing which side is
upstream — the tool does not know, and a confident wrong answer is the defect being fixed.

### Protocol snapshot

`skills/parley-deck/references/COOPERATION.md` carries the audit's protocol-text corrections: §2
documents all three roster-authority states, §12.12's dangling slug is fixed, the Quickstart names
§15 and §10, §3's layout includes `agents.toml` and `runs/`, and §11.B no longer contradicts its own
branch-protection advice.


## 2.9.0 — 2026-08-19

### Added — `zcode` is a supported install target and a roster adapter

Tracks parley-deck-cli 1.45.0. The installer gained `zcode` as a target
(`~/.zcode/skills`, confirmed against the runtime bundle and against the vendor's own bundled
configuration guide), bringing the target count to 15.

### Changed — the roster `STATUS` vocabulary gained two terms

`model-from-config` and `effort-from-config`. They mark a `MODEL`/`EFFORT` cell that was read out
of the **agent's own** configuration because its CLI exposes no flag for the value — so no parley
layer can bind it and the process reads that file itself at launch.

The documented rule is unchanged: a cell must never show a *parley-side* declaration the argv does
not carry. These terms exist so the weaker claim is never mistaken for the stronger one — such a
row is never reported as `ok`, and `roster show --explain` names the file it read plus the
limitation (the file can change before launch, and the CLIs do not echo the model back, so the
value is not confirmable after a run).

Applies to `zcode` (model and effort), `kimi` (effort) and `opencode` (effort).

## 2.8.0 — 2026-08-12

### Changed — bundled protocol snapshot: the two `deliberation` budget cells

Tracks parley-deck-cli 1.44.0. The §4.0 per-track table previously printed **`unbounded`** for
`deliberation` in two cells while the driver silently applied its own defaults — 3 fix-up cycles and
1 cross-review round. The text and the tool disagreed, and the text lost.

| Cell | Was | Now |
| --- | --- | --- |
| Fix-up (Phase 8) | `unbounded; strict_gate available` | `cap 5 cycles; strict_gate available` |
| Cross-review rounds (Phase 2) | `unbounded` | `capped at 3 after round 1, then escalate` |

The run halts with a blocking escalation when another round or attempt would exceed either cap — reaching the last allowed one is not itself a halt. The CLI charges a cycle when it is
RESERVED, before the fix-up runs, so a failed attempt still spends it; its enforcement is **not** a
security boundary against a participant that edits the workspace — see parley-deck-cli 1.44.0 for the exact limits. The
cross-review ceiling now binds the consensus-BLOCK back-edge as well, on `standard` (cap 2) as well
as `deliberation` — previously that path ignored both. A budget is
an escalation threshold, never a close criterion, and there is no severity floor. The structured
trajectory payload the idea ratified is **not implemented yet** and is a named remaining piece.

Ratified by the §7 idea `meta-protocol-change-phase-packet-and-fixup-budget` — four cross-review
rounds, accepted by codex-1, hermes-1 and kimi-1. The CLI enforces both cells in the same release, so
the printed number and the enforced number are the same number.

## 2.7.0 — 2026-08-11

### Changed — bundled protocol snapshot

The §7 promissory note is retired. The bundled `references/COOPERATION.md` previously said the
deck's own overlay would arrive "once that ships"; the overlay is now **partially implemented** in
parley-deck-cli 1.43.0, so the text states what exists and what does not instead of promising a
future:

> the file grammar, the `parley.protocol-lock/v2` lock and composition at the terminal boundary
> exist and are extend-only; the roster-annotation identity slot and the removal of prose-matched
> zone addressing do NOT. Do not rely on the parts that are absent.

Changed identically in all three copies of the protocol — this snapshot, the CLI's embedded default,
and the CLI's own deck — so the three cannot disagree about what is implemented.

## 2.6.0 — 2026-08-07

Ships with parley-deck-cli 1.42.0 (idea `meta-protocol-change-global-core-protocol`).

### Added

- **The protocol is now a global core with a generated deck view.** SKILL.md documents
  `parley protocol status|render|check`, that the deck's `COOPERATION.md` must not be hand-edited,
  that core releases are write-once, that `publish` is attended-only, and that a missing pinned
  release blocks rather than substituting.
- The §7 blast-radius clause in the bundled protocol snapshot: a CORE change needs the meta idea
  and explicit user ratification; a DECK change is a normal idea.

### Stated limits

`render`'s loss report is a line-level diff, not a Markdown semantic analysis — an empty report
means no line disappeared, not that no meaning was lost. Per-idea pinning, the deck overlay and
OS-sandbox enforcement are ratified but **not implemented**, and the skill says so rather than
describing them as available.

## 2.5.1 — 2026-08-06

Corrections found by the multi-agent review of parley-deck-cli 1.41.0. Ships with that release.

### Fixed

- **The legacy-deck remediation was factually wrong.** SKILL.md told agents a legacy deck keeps
  working "until `parley roster sync` moves it across". `roster sync` moves nothing across — it
  rebases an *existing* deck roster onto the machine values, and on a legacy deck it correctly
  reports "nothing to do". The real paths are `parley roster migrate` (fleet, attended, backed up)
  or `roster set` per member followed by `roster render`, and neither was named.
- **Membership is the deck file.** Documented explicitly: the machine layer seeds values, not
  members, so a deck declaring two participants runs two. A deck declaring no roster shows the
  machine roster marked `inherited-roster`, and `roster render` will not commit it without
  `--adopt-inherited`.
- **Bootstrap no longer records roster picks in the §2 table.** §2 is a generated view; the
  instruction now names `parley roster set` and `parley roster render`. The same contradiction was
  removed from the bundled protocol snapshot.
- **New verbs and flags documented**: `roster render`, `roster migrate`, `--all`, `--explain AGENT`,
  `--scope deck|machine`, and the `--confirm-breaking` requirement for membership changes.
- **Status vocabulary extended**: `section2-only`, `inherited-roster`, `not-in-roster`.
- Bundled `references/COOPERATION.md` resynced to the ratified protocol.

Notable changes per release. Dates are release dates.

## 2.5.0 — 2026-08-06

Sync to `parley-deck-cli` 1.40.0, which standardized roster operations.

### Changed

- **The skill no longer describes a roster format of its own.** `parley roster show` is named as
  THE answer to "what is the current agent roster?", and the skill reproduces its output rather
  than assembling a table by parsing §2, `agents.toml`, or `parley agents list` — which is how one
  question came to have three different answers.
- **The frozen 11-column contract is documented**, with the rule that matters:
  `MODEL` and `EFFORT` are what the launch **actually passes**, or `unknown`. A configured value
  the argv never carries shows up as `STATUS=model-drift`/`effort-unknown`, never as a confident
  cell. Model family and company are CLI-derived with gateway prefixes peeled first, so
  `litellm/xai/grok-4.5` is xAI via LiteLLM, and an adapter never implies a company.
- **`roster set` and `roster sync` are documented** with their safety properties: preview by
  default, `--scope deck` writing the committed file rather than the gitignored one, `--state
  inactive` marking rather than deleting, and sync's one-directional **rebase** semantics that
  enumerate every deliberate pin with the exact `--keep` needed to retain it.
- **Bundled protocol snapshot resynced**: `COOPERATION.md` §2 is now a generated, non-authoritative
  view; `parley-deck/agents.toml` owns the roster. Decks with only the old hand-written table keep
  working and report `legacy-roster`.

Designed through a full Parley Deck run (`roster-operations-standard`, track `deliberation`).

## 2.4.0 — 2026-08-06

Sync to `parley-deck-cli` 1.39.0. That release changed what decides whether a headless participant
can write its own artifact: `headless_args` **is** the launch, and `autonomous_write` became a
declaration audited against it. The skill still taught the older two-list model — guidance that
would reproduce the defect 1.39.0 fixed.

### Fixed

- **`SKILL.md` said the source of truth was the wrong field.** *"The source of truth for each
  agent's mode is the spec's `autonomous_write` field"* pointed readers at the field that launches
  nothing, three lines under the table a facilitator reads to pick a flag. Replaced: the source of
  truth is the **effective launch argv**; `autonomous_write` is a verification contract to audit it
  against. A config layer that overrides `headless_args` replaces it wholesale and can silently drop
  the enabling flag — inspect the effective arguments, not the label, before trusting a participant
  can write. The existing workspace-confinement fail-closed rule is retained.
- **The command-construction recipe described an assembly the CLI does not perform.** It read as one
  numbered list covering both hand-rolled invocations and `parley`-driven launches. Split into an
  explicit **manual facilitation** branch (which keeps the multi-step assembly) and a **Parley CLI**
  branch: resolved `headless_args` is the complete argv template, `{prompt}`/`{root}` are
  substituted inside it, and nothing — no permission, model, thinking, profile or prompt argument —
  is appended afterwards.
- **`writeModeArgs` removed from the documented config shape.** No such field exists in the CLI; the
  write-enabling flag belongs **inside** `headlessArgs`. A separate list teaches a two-list launch
  model the CLI does not implement. Both `SKILL.md` and `WORKED_EXAMPLES.md`
  updated, with a **migration note**: an existing `headless-agents.local.json` carrying
  `writeModeArgs` should have those arguments merged into `headlessArgs` and the field removed.
- **`compatibility.json` `skillVersion` was `1.4.3` while the package was `2.3.0`** — four releases
  of silent drift, because nothing read the field. Now `2.4.0`, and guarded.

### Added

- **`opencode` row** in the Autonomous Execution table: `run --auto`, prompt as an argv positional.
  `opencode run` writes unattended even without `--auto`, but the flag is passed explicitly —
  an implicit vendor default is what changes between versions.
- **A version-sync guard.** `scripts/build-addon-manifest.js` now fails when
  `compatibility.json`'s `skillVersion` and `package.json`'s `version` disagree, and
  `test/manifest-coverage.test.js` asserts the same via the exported check. It lives in **both**
  places on purpose: `prepack` runs the script but not `node --test`, so a test-only assertion
  would leave `npm publish` ungated — the exact path the drift took. Bumping `package.json`
  without `compatibility.json` now fails the suite *and* the pack step.

Designed and reviewed through a full Parley Deck run (`skill-sync-cli-1-39`, four participants,
two rounds, two signoff revisions). Three of the four defects were found by participants rather
than by the brief.

## 2.3.0 — 2026-08-05

### Changed

- **Bundled protocol snapshot resynced to `§15 Verification integrity`.** The skill ships
  `skills/parley-deck/references/COOPERATION.md` as the portability fallback an agent loads when
  the live project protocol is unavailable. `parley-deck-cli` 1.38.0 ratified a new §15 — what
  makes a verification valid: no verdict on a claim you own, a mandatory provenance tag on every
  verdict (`PRIMARY` / `SECONDARY` / `RECALL`, untagged reads as `RECALL`), conflicts resolved by
  evidence and never by counting participants, a witness requirement for exemption claims,
  drafter position-change disclosure, and a steelman requirement on unanimous judgment-shaped
  ideas. It also fixed a contradiction in §4.0, which listed round-1 independence among invariants
  "never dropped for speed" while §11.A said there is no enforcement beyond agent discipline.
  The bundled fallback carried none of that and would have handed an offline agent a protocol two
  sections behind the live one.
- The snapshot is regenerated **mechanically** from the CLI's embedded bootstrap template, with
  the two header lines the skill genericizes further (`Transport`, `Created`) swapped back in —
  the same relationship that held before this change, verified by diff.

### Note on how this was caught

Nothing in the skill's test suite compares the bundled snapshot against the live protocol; the
`SKILL.md` drift check is a runtime `shasum` comparison that warns at session start, not a test.
The stale snapshot was found by hand after the CLI release. The **integrity manifest did its job**
— `build-addon-manifest.js --check` exited 1 with `parley-deck: STALE parley-addon.json` as soon
as the file changed — but that guards the payload against damage, not the payload against being
out of date. A drift test in this package is recorded as a follow-up.

## 2.2.0 — 2026-08-01

### Fixed

- **`doctor` no longer calls a byte-perfect install broken.** Installing all six skills with a
  foreign installer — including the universal `skills` command this README recommends first —
  reported five of six `malformed` and exited 1, because a tree can only be proven intact
  against a packaged manifest and only `parley-bidding` shipped one. Every packaged skill now
  ships a `parley-addon.json`, and the proof is anchored through each unit's packaged source
  directory rather than through an add-on-only field, which the core skill never had. Such a
  tree now reports `valid-unmanaged`: healthy, and not owned by this installer.

- **`doctor` no longer called a gutted install healthy.** With this installer's own marker
  retained, an add-on reduced to a single `SKILL.md` reported `valid`, `managed: true`, and
  `doctor` exited 0 — for four of the six skills. An add-on's required-file list was `SKILL.md`
  and nothing more, and the manifest check had nothing to check against. Manifest coverage
  closes it: the marker now records a payload digest for every skill.

- **The core skill's required-file list was shorter than what it installs.** A natively
  installed core survived deletion of `plugin.json`, `agents/openai.yaml` and
  `references/WORKED_EXAMPLES.md` with `doctor` reporting `valid` and no problems at all. The
  list is now derived from the copy plan instead of hand-maintained, so it names every file the
  installer writes.

- **Manifest coverage is mandatory rather than opt-in.** `build-addon-manifest.js --check`
  verified only directories that already carried a manifest, so the absence being checked for
  removed a skill from the check. A packaged skill without a manifest is now a `--check`
  failure, and a newly added skill cannot repeat this silently.

### Upgrading — one-time action required

**If you installed with 2.1.0 or earlier, `doctor` will report your add-ons `malformed` until
you re-run `install`.** Those installs recorded `manifest: false`, which was true when they were
made; trusting that record now would leave them on the old `SKILL.md`-only check forever, which
is the defect above. Re-run your usual install command — for example
`parley-deck-skill install --target all` — and `doctor` returns to green. `--force` is not
needed: these are this installer's own trees and it still owns them.

Re-running install replaces the payload with the packaged one and refreshes the marker. Local
edits to an installed skill are overwritten, as they are on any install. Nothing outside the
skill directories is touched.

This is deliberately loud. The alternative was that the fix never reaches an existing install,
because nobody re-installs while `doctor` is green.

## 2.1.0 — 2026-08-01

### Added

- **`parley-bidding`, a sixth skill.** Evidence-backed bidding on software procurements:
  discovery, qualification, requirements analysis, bid preparation, release freezing, portal
  staging, and submission — with every consequential step held by a human. Tender and portal
  content is treated as untrusted evidence rather than as instruction; the skill never handles
  a password, cookie, token, or MFA code, and it never treats an upload as a submission or a
  green screen as a receipt. Seven local, deterministic Python tools; adapters for
  Cosinex/DTVP, NRW, subreport ELViS, and a manual profile capped at operator-attested proof.

  It installs by default, including on `install --force` upgrades. What expands is
  *availability*, not permission. Use `--no-addons`, or `--only` without it, to leave it out.

- **Add-on payload integrity.** An add-on may now ship a `parley-addon.json` manifest listing
  every payload file with its raw SHA-256, plus one aggregate digest. The installer records
  the manifest's aggregate and its own hash in the install marker, so deleting the manifest
  after installation is detectable rather than a silent downgrade. `doctor` and `status`
  report integrity problems separately from missing required files.

  This is **defect detection, not tamper resistance** — anyone who can rewrite the payload can
  rewrite the marker beside it. It catches partial copies, interrupted installs, stray
  generated files, and accidental edits.

- `npm test` now runs the bidding add-on's Python suite (54 tests across seven files) and
  verifies every shipped add-on manifest. A missing interpreter **fails** rather than skips.
- A CI workflow that runs on every push and pull request, across Python 3.10 and 3.13. Before
  this, tests ran only after a release was published.
- `doctor` and `status` report operational availability separately from payload validity. An
  add-on whose manifest declares an interpreter it cannot find is reported `valid` **and**
  `unavailable`, and `doctor` exits non-zero. `paths` does not probe — it answers where a skill
  would go, and must not execute a `PATH`-resolved program to do it.

  The probe looks for **`python3` specifically**, and is resolved against the environment the
  caller passes, not the parent process's. On a Windows host where only `python` exists, or
  where `python3` is the Store app-execution alias, the add-on is reported unavailable. That is
  the fail-safe direction and matches how the skill's own published commands invoke it.

### Changed

- **`doctor` no longer approves a gutted add-on tree.** An add-on directory containing nothing
  but `SKILL.md` previously reported `valid`. With a manifest present it now reports
  `malformed` on any missing, modified, or undeclared file.
- **Installation and removal are atomic across the whole fleet**, not merely per skill
  directory and not merely per target. The complete target x unit plan is checked before the
  first write or the first deletion, and a predictable failure anywhere produces **zero** writes
  and zero deletions. The questions asked are the ones a mutation actually depends on: may this
  destination be touched (is it ours), can it be created (is an ancestor a non-directory, or
  unwritable), and does the source payload agree with its own manifest.

  `--force` overrides **whose** tree may be replaced or removed. It does not suppress the
  feasibility checks, and it does not let recorded data widen the command's path scope: add-on
  names read from an install marker are validated as plain skill names, confined to a direct
  child of the skills directory, and accepted only when this package ships that add-on or the
  destination already carries this installer's marker claiming that identity. Manifest file
  keys are validated and confined to the payload root for the same reason.

  Both mutations are transactions rather than predictions. Installation stages every unit
  first, commits them by rename, and reverts every earlier commit if any later one fails. Removal renames every destination in the plan
  aside first — a rename needs permission on the parent only — and only once the whole fleet is
  set aside is anything deleted. A rename failure rolls back and deletes nothing. A
  deletion failure afterwards leaves a named leftover directory and is reported as a warning,
  because the destination is genuinely gone. For the same reason a replacement that has already
  committed is never reported as a failure.
- The published-command documentation guard was generalized from a hardcoded `node --test`
  pair to a `{binary, flag}` shape, and gained a **static** `python3 scripts/*.py` arm that
  checks the referenced script exists and compiles, without executing it.

- **A third verdict, `valid-unmanaged`.** An installed skill directory with no readable
  install marker is no longer automatically `malformed`. Where the packaged skill ships a
  manifest and the installed tree's manifest fully verifies, the payload is *provably* intact
  and the only missing fact is provenance — so it is reported `valid-unmanaged` with
  `managed: false`, and it does not fail health. `doctor --json` carries both the status and
  the boolean, so automation that requires tool-managed installs can still insist on one.

  A marker that is present but unreadable, or one naming another installer, stays `malformed`:
  that is corrupted management metadata, not "never installed by this tool". A tree with
  neither a marker nor the manifest its packaged source ships also stays `malformed` — that is
  the gutting signal.

  **Known residual.** *(Resolved in 2.2.0 — every packaged skill now ships a manifest. The
  paragraph below describes 2.1.0 as released and is kept for the record.)* Only
  `parley-bidding` ships a manifest today, so a skill installed by a
  third-party installer that does *not* ship one has nothing to verify against and is reported
  `malformed` with the reason stated. Installing all six skills with the universal `skills` CLI
  therefore reports one `valid-unmanaged` and five `malformed`, and `doctor` exits 1. Closing
  that means shipping manifests for the remaining skills; it is tracked as a follow-up and is
  deliberately not done here, because the ratified design for this change holds the other
  add-ons unaffected. The payloads are untouched and fully usable either way — this is a
  verdict about what this tool can vouch for, not about the files.

- **`valid-unselected`.** Read-only commands now report an add-on directory that is on disk
  but absent from the recorded install selection, instead of omitting it. `--no-addons` and an
  excluding `--only` write only what they select — they do not remove what is already there —
  so previously a green `doctor` was not evidence that the opt-out had taken effect. It fails
  health with the remedy named. The payload verdict stays separate: a tree this tool installed
  is `valid-unselected`, not `malformed`.

- `status` remains informational and always exits 0, even when it prints an `integrity:` or
  `unavailable:` line. **`doctor` is the health gate** and is the command to use in scripts and
  CI; it exits non-zero on any problem.

### Known limits

Installer mutations are single-writer in 2.1.0. Do not run two `install`/`uninstall` commands,
or another skill manager targeting any of the same skills roots, at the same time. Wait for one
command to finish before starting the next. Concurrent processes are not isolated; an
overlapping rollback can invalidate a command that already reported success. After any suspected
overlap, serialize further commands, run `doctor`, and reinstall the intended selection.

### Compatibility

Install markers written by 2.0.0 carry **neither** a schema version nor a manifest record, and
that exact shape is treated as legacy for the skills that shipped in 2.0.0, so upgrading in
place does not report a healthy install as malformed. The exemption does not extend to a skill
whose packaged payload ships a manifest — `parley-bidding` shipped in neither 2.0.0 nor with a
manifest-free installer, so a schema-less marker there can only be damage, and is reported with
the repair named. Otherwise deleting one or two metadata fields would silently downgrade a
current install from byte validation to none. `--no-addons` and `--only <name>` are unchanged.

## 2.0.0

Skills moved to a `skills/<name>/` layout, with the core protocol and its add-ons as siblings
so a generic skill installer sees all of them. See the GitHub release notes for `v2.0.0`.

---
name: parley-design-check
description: "Run the checkable part of the PDS/1.0 design doctrine against files on disk: design artifacts, DTCG token documents, stylesheets and markup. Use when a design run needs its rules enforced reproducibly rather than argued, when a conformance level claim has to be verified, or when a review wants findings that are stable and diffable across runs. Separable enforcement companion to the parley-design add-on: it reads that skill's rule registry, refuses to check rules when the registry is absent, reports what it cannot judge instead of passing it, and has no runtime dependencies and no network access."
---

# parley-design-check

The checker reads the rule registry from `parley-design`. Its detectors examine local files. Each finding has this form:

```text
rule-id — violation — remedy
```

The checker uses only Node built-ins. It needs no dependencies, framework, agent runtime, or network access. It checks token structure without a vendored schema. The doctrine works without the checker. A participant can write the same findings by hand.

## Writing standard (ASD-STE100)

Use ASD-STE100 Issue 9 for new English prose, including work outside a Parley idea.
In an idea, follow the live writing policy. Read Appendix B if the deck has adopted it.
Respect a documented working-language override. Apply any valid `ste_output: false` exception only to its idea.

Outside an idea, read `../parley-deck/references/STE100.md`.
If absent, use `skills/parley-deck/references/STE100.md` from the same package version.
Preserve all Appendix B exemptions, including quotations, code, required syntax, and tool output. Apply STE to the surrounding prose.

Preserve checker commands, reports, and verdict tokens. Apply STE to your explanation.

## When to use it

- Run the checker before review. Enter its findings in the ledger so reviewers can examine the remaining questions.
- Use it on the single-agent fast path for a change within a ratified system.
- Check a project's conformance claim.
- Use the exit code as the gate in a pre-commit or CI check.

Never use the checker as a substitute for human judgment. Source alone cannot establish most judgments about a machine-made appearance. The checker reports what it cannot judge and never gives those items a pass.

## Commands

```text
check <paths...>                      run the registry's rules over files on disk
check --level L1|L2|L3|L4 <paths...>  verify a conformance claim as well
check --json <paths...>               emit the report as JSON
```

```text
--registry <path>   the RULES.md to read; default is the installed parley-design
--contract <path>   the CONTRACT artifact system rules are judged against
--waivers <path>    the single waiver file; default is the one the contract names
--surface <name>    core or web; default is inferred from the inputs
--json              machine-readable report on stdout
--help --version
```

In a checkout, run `node skills/parley-design-check/bin/check.js check <paths...>`. You can also run the installed add-on. Supply files or directories. The checker walks directories and skips hidden directories, `node_modules`, and build output.

### Exit codes

| code | meaning |
|---|---|
| 0 | `PASS`, and nothing else |
| 1 | findings: at least one VIOLATION or NEEDS_REVIEW |
| 2 | the run itself failed: bad usage, an unreadable input, a broken registry, a detector that threw |
| 3 | rule checks refused: no registry was found |
| 4 | `UNJUDGEABLE`: the run judged nothing it could report on, or a level claim went unverified |

A successful run can produce findings. Exit 1 distinguishes findings from a failed run with an empty ledger.

Only `PASS` exits 0. Exit 4 covers a run with no readable inputs or a stylesheet that the scanner could not tokenize. Missing evidence for a claimed level also causes conformance failure and exit 4 (PDS §9 rule 3). CI must use the process exit code. A later reading of the JSON cannot change the gate result.

## What it reads

| input | tier | recognised by |
|---|---|---|
| PDS artifacts | `T0 ARTIFACT` | `.md` with frontmatter carrying a `kind` PDS defines |
| token documents | `T0 ARTIFACT` | `.json` in the DTCG format, with `$value` leaves |
| stylesheets | `T1 SOURCE` | `.css` |
| markup | `T1 SOURCE` | `.html`, `.htm`, `.jsx`, `.tsx`, `.vue`, `.svelte`, `.astro` |

The report lists other files under `not-inspected` with a reason. An unread file cannot pass.

### The stylesheet scanner, and the file it could not read

The scanner must read the declarations that the browser applies, including declarations below a syntax defect. Probes found eight constructs that the scanner had mistaken for structure. Each fix treated the affected text as content. The scanner now accounts for token types and the functions that consume them.

**Token types.** The scanner accounts for every CSS §4 output token. Some tokens can contain `{`, `}`, `;`, or `:` as content. They include strings, bad strings, URLs, bad URLs, tokens with escapes, simple blocks, and idents inside hash-tokens or at-keywords. Number, percentage, dimension, delim, comma, colon, semicolon, whitespace, CDO, and CDC tokens cannot hide those structural characters.

**Token consumers.** The passes include comment removal, block parsing, decoding, literal masking, and declaration splitting. An earlier comment pass skipped one code point after a backslash. Section 4.3.7 consumes up to six hexadecimal digits and the whitespace after them. A hexadecimal escape consumed a newline. The passes then disagreed about the string boundary and one missed a real comment. The checker certified L3 with `PASS` and exit 0 while the browser applied the colour.

The table at the start of `lib/css.js` names one consumer per token type and its callers. Only that consumer determines where the token ends. A pass may interpret the token for its own purpose. A pass must never decide where a token ends. A second consumer is a defect even if both consumers agree.

**Simple blocks (§5.4).** Each `(`, `[`, or `{` opens a matched block. A closer pops the innermost open block only if it matches. Otherwise, it remains an ordinary component value. Only when a rule is innermost can `{` open a rule, `}` close one, or `;` end a declaration. Inside `(…)` or `[…]` these three characters are content.

**Declaration spelling (§4.3.7).** Browsers read `col\6fr` as `color`, `#\66 f0000` as `#ff0000`, and `11p\78` as `11px`. Function names and units are ASCII case-insensitive idents (§3.3). The checker matches `RGB(255, 0, 0)`, `VAR(--x)`, and `11PX` in lowercase. Custom property names are case-sensitive. The checker distinguishes `--Brand` from `--brand`.

Every detector matches the decoded spelling of ident sequences and loose escapes. Each message shows the original spelling beside the decoded form. URL contents stay verbatim. Neither names, lengths, nor literal matches come from inside a URL. For example, `fill: url(#fade)` contains a locator.

In strings, the scanner decodes escapes only for ident code points or spaces. For example, `"\49 nter"` spells the face `Inter`. If an escaped code point affects later parsing, preserve the string as written and mark the file unreadable. Examples include a comma in a font-family list, a brace, or a parenthesis. Escaped quotes and backslashes remain valid as written, as in `content: "say \"hi\""`.

The scanner marks a file unreadable for any open comment, string, or URL at end of input. An unmatched closing brace, an unclosed block, or unbalanced declaration parentheses also make the file unreadable. So do an unsupported escape or discarded text inside a rule.

- The report lists the file, reason, and line under `inputs.unreadable`.
- Each stylesheet detector reports `UNJUDGEABLE` for its rule against that file. An affected `system` rule leaves L3 unverified.
- The run exits 4 regardless of findings elsewhere.

Detectors still report violations in the readable parts. A partial read cannot produce a clean run.

A Markdown file with `spec: PDS/1.0` and invalid frontmatter fails `pds-check:l1-frontmatter-parses` (PDS §2 rule 5). This failure never enters `not-inspected`, with or without a level claim, even when adjacent artifacts claim a level. A parsed artifact with an unknown kind fails `pds-check:l1-artifact-kind`. A spec declaration without a kind stays under `not-inspected`. PDS.md and RULES.md use this form to define the spec.

The canonical subset allows one-line values, flow lists and maps, and block lists of these values. A flow collection may contain flow collections of scalars. Deeper nesting, tabs, and block mappings fail.

The scalar lexer rejects unquoted `,`, `[`, `]`, `{`, `}`, and `#`. It also rejects trailing comments, escapes, unmatched quotes, and whitespace around a value. It gives the reason for each rejection. L1 rejects all keys outside the subset, including `x-` extension keys.

## The registry contract

The registry includes `parley-design/references/RULES.md` and the adjacent surface annexes. The lookup order is explicit `--registry`, `PDS_REGISTRY`, then the installed sibling `parley-design`. The last fallback searches a bounded number of parent directories from the working directory.

- A test verifies that the checker has no bundled registry. A bundled copy could enforce rules that nobody ratified.
- Without a registry, the checker refuses rule checks, reports the reason on stderr, and exits 3. It still runs independent structural and token checks. An absent explicit `--registry` causes refusal without fallback.
- Each report includes `implements: PDS/1.0`, the registry version, and its digest. The digest contains the first twelve hex characters of SHA-256 over the registry file.
- A duplicate rule ID stops the run and identifies both sites. Unknown keys produce warnings except for `x-` keys. Unknown rule IDs give `UNJUDGEABLE`.

## Capability, and what it will not pretend

The checker generates its entire capability declaration from `lib/detectors`. This version obtains `T0 ARTIFACT` and `T1 SOURCE` evidence.

Each undecidable rule in scope receives `UNJUDGEABLE` and a reason:

- The rule needs a running interface for `T2 RENDERED` or `T3 PIXEL` evidence.
- The registry reserves the rule for agent judgment. No detector may decide it.
- No detector implements the rule. Two thresholds use calibration values in surface-annex prose. The checker keeps no separate copy.
- A `system` rule lacks a ratified `CONTRACT`.
- The supplied paths lack required inputs.
- The scanner could tokenize only part of a source file that the rule uses.

Rules for other surfaces appear as out of scope. They receive no pass.

### What it will not take on trust, and what it still cannot bind

The checker recomputes conditions that depend on the run's own claims.

| Condition | Evidence and result |
|---|---|
| Recusal (§5 rule 2) | The critique's artifact path identifies its author. A declared `agent` that differs from the author ID in the filename fails the check. A derived proposer ID fails for that proposer's direction. |
| G1 sharing | Use recorded `g1-signatures` and this run's ban-list findings before waivers. |
| G2 winner's token file | Read the file again. Compare its digest with `tokens-digest` in the VERDICT. |
| `waived` winner VIOLATION | Require a valid, unexpired entry with an independent countersignature. The entry must cover the winner's DIRECTION or its named token file. |
| Waiver independence | Both IDs must occur in the artifact roster. Without a roster, the finding stays open. |
| Process order (§1 rule 1) | Check each artifact against the step-to-phase mapping. Never use artifact counts to decide process order. Counts alone miss swapped rounds. |
| Primary-axis assignment (§4 rule 2) | Recompute the U1 rotation from the brief's declared axes. Compare it with the DIRECTION's `assigned-position`. |
| Crossed gate (§3) | Each crossed transition needs a recorded outcome, including G3 and G4. A contradictory finding invalidates a recorded pass. |
| Cited rule IDs | Resolve each ID in the loaded registry. An unknown ID gives `UNJUDGEABLE` and leaves the level unverified. |
| Named waiver file | Report a missing or unreadable file when a CONTRACT names it. Never treat a missing or unreadable named waiver file as an omitted file. |

Three limits apply to these checks.

- **Critique identity.** The protocol names round files by agent ID. Only the filename identifies the claimed author. It has no signature. The checker cannot distinguish `claude-1` from `hermes-1` at `round-02/hermes-1.md`. An unrelated fresh name such as `round-02/wren-4.md` also avoids a match against DIRECTION authors.

  A proposer suffix after a non-alphanumeric boundary, such as `claude-1.critique`, fails recusal for that proposer's direction. The level lists an author as `recusal-not-anchored` if no other run artifact records that author. An unrelated fresh ID can represent a genuine critic who proposed nothing. PDS/1.0 defines no roster. A facilitator roster bound to keys or cryptographic authorship could establish identity. Both are outside this checker.
- **Waiver independence.** For PDS §8 rule 2, the checker can verify that the grantor and countersigner have distinct IDs in the run's roster. The ledger records the judgment about independent motivation. The parser cannot establish it.
- **Token drift.** `tokens-digest` reveals edits after the VERDICT, including changes between DECIDE and CONTRACT (§3 G2). A VERDICT can ratify a file that already includes grafts. Only the re-expression test then covers those grafts. A round-01 digest before any graft would close this gap. PDS/1.0 defines no such DIRECTION field.

### Verification integrity (§15)

For a Parley verdict, apply live `COOPERATION.md` §15.
Use the checker's `T0 ARTIFACT` or `T1 SOURCE` evidence. Preserve its report and each `UNJUDGEABLE` result.
Only a non-owner may give a Parley verdict on the claim.

For `PRIMARY`, quote the command you ran, its inputs, and the relevant output.
For an authoritative report, quote the relevant result with its stable locator.
Limit the verdict to the observed tier and the inputs that the checker could read.

## Conventions this checker needs

These checker conventions use existing format extensions. These conventions do not change the doctrine.

- In the token document, declare text pairings under `$extensions["org.parley.pds"].pairings`. Each `{text, on, kind}` entry uses `text`, `large-text`, or `non-text` for `kind`. Without pairings, the contrast floor is `UNJUDGEABLE`.
- Set `$extensions["org.parley.pds"].reserved: true` for a token held in reserve. This distinguishes a deliberate choice from an abandoned token.
- Join token path components with hyphens. Split camel-case boundaries and convert letters to lowercase. For example, `color.text.muted` becomes `--color-text-muted`.
- The checker reads the optional contract keys `states`, `effect-budget`, `tokens`, `waivers`, and `faces`. Each face can be a name or a `{name, why}` entry with its reason.
- Any run artifact can declare a `gates` list. Each entry has an `id` and an `outcome` of `pass`, `fail`, or `abstain`.
- Any run artifact can declare `g1-signatures`. Use one `{direction: <handle>, fires: [...]}` entry per direction. Write each fired ID as `rule-id=the declared value that evidenced it`. A flat list fits the canonical frontmatter depth limit. Do not configure the ban list here. The checker derives it from the registry as `RULES.md` does.

  The checker also recomputes sharing from its ban-list findings against direction artifacts. A recorded signature that omits an observed ID fails G1. G1 reads findings before waivers because a single-file waiver cannot change what two directions share.
- Use machine-readable participant IDs for `granted-by` and `counter-signed-by`. Check both IDs against the run's DIRECTION and CRITIQUE authors, Decider, and Design System author. Without participant-bearing artifacts, independence is unknown and the finding stays open (PDS §8 rule 2). Distinct IDs alone are insufficient. Every rejection produces a `waiver rejected:` line with both IDs. Supply the run's design artifacts with the source to support a waiver.
- For the effect budget, the checker treats each stylesheet as one surface. This approximation is the only case where the checker trades precision for a result it can compute.

## Waivers

Read waivers from the file named in the contract or from `--waivers`. Each entry needs a rule ID, path scope, reason, expiry, granting participant, and countersignature. Resolve the scope relative to the waiver file or working directory. For a detector finding, the scope must resolve to the affected file. For a VERDICT's `waived` answer, it must resolve to the winner's DIRECTION or its named token file. Both checks use the same path test.

Reject an entry that names more than one rule through a wildcard. Reject scopes wider than a path, expired entries, and entries without a grantor. Reject a waiver if the checker cannot establish countersignature independence. Every rejected waiver leaves its finding open in the ledger.

A grantor cannot countersign. Under PDS §1, the agent ID in a round filename identifies the author of that file. An author of the waived work cannot countersign.

Reject the waiver if a signer appears only in an artifact that signer wrote. Reject the waiver if the run has no participant roster to check both IDs. The checker rejects waivers scoped to the ratified system for a `system-blind` rule.

## Conformance levels

A level consists of obligations. The checker declares each obligation before it tests it. An undeclared obligation cannot verify a level. The report lists every obligation, its requirements, and its result. Missing evidence gives `unverified`. In that case, the level reports `not verified` and the run exits non-zero.

| Level | Required evidence |
|---|---|
| L1 | Each candidate parses, declares the spec version, names a PDS §2 kind, and supplies its required fields. |
| L2 | Meet L1. Supply each mapped artifact at its §1 location. Each DIRECTION resolves `tokens` from its directory to its own adjacent `<agent>.tokens.json` (§1 rule 3). Two directions cannot share a token file. Check recusal against the critique path. Recompute the §4 rule 2 assignment from the brief's `run-id` and deduplicated primary positions. |
| L2 | For G1, count distinct directions on the declared axes. Check each position against its enumeration. Check duplicate Signatures and sharing in recorded and observed ban-list signatures. |
| L2 | G2 requires one winner and bounded grafts that name its existing tokens. The winner's token file must match the VERDICT's `tokens-digest`. Answer every winner violation. Each `waived` answer needs a valid waiver scoped to the winner's work. |
| L2 | Record each crossed §3 transition. Recompute G3 and G4. An open finding named by the gate refutes its pass. Resolve cited IDs in the loaded registry. |
| L3 | Meet L2. Supply a DTCG document with a type for every token and `colorSpace` for every colour. Values must compute. Aliases must resolve without cycles and point strictly down declared tiers (PDS §3 G3). Check registry `system` rules against real source. The checks must be clean. |
| L4 | Report `UNJUDGEABLE`. L4 needs rendered evidence. |

L3 lists checkable `system` rules without a detector under `system-rules-not-decided`. Read that list with any verified L3 claim. The checker evaluates level obligations after waivers. A finding suppressed by a valid waiver is closed.

L2 lists each critique author that no other run artifact records under `recusal-not-anchored`. The report prints a `recusal` line. A new critic may legitimately have no proposal. The checker cannot distinguish that critic from a proposer with a fresh ID. The checker never counts this entry as a finding.

Conformance results use `pds-check:<slug>` to distinguish them from registry rules. A gate message uses a colon where PDS §3 uses an em dash. The checker reserves the em dash for the finding separator. PDS §3 specifies the canonical format of gate messages. The exact output can differ.

## Adding a detector

Add one module under `lib/detectors`. Name it for the condition it detects.

```js
module.exports = {
  rule: "core:example",          // an id the registry declares
  tier: "T0",                    // the tier the registry gives that rule
  inputs: ["artifacts"],         // artifacts | tokens | styles | markup
  summary: "what it decides, in one clause",
  run(ctx) {
    return [{ verdict: "VIOLATION", path, line, violation, remedy }];
  }
};
```

Return an empty array for a clean pass. Return `{verdict: "UNJUDGEABLE", violation, remedy}` when evidence is missing. Each result needs a violation and a remedy. Neither may contain the finding separator. The engine fails the run if either requirement fails.

Supply failing and passing fixtures under `test/fixtures/<detector-name>/{fail,pass}`. The suite discovers detectors from the directory. A missing fixture fails the suite. The suite also checks that the detector judged the passing fixture.

## Tests

```text
node --test "skills/parley-design-check/test/*.test.js"
```

The tests run offline in well under five seconds. They cover registry grammar and fatal errors, generated capability, the fixture pair for every detector, and refusal. They also cover exit codes, finding format stability, waivers, and conformance levels.

## Files

```text
skills/parley-design-check/SKILL.md            this file
skills/parley-design-check/bin/check.js        the CLI: arguments, report rendering, exit codes
skills/parley-design-check/lib/registry.js     the literate-registry reader and its strict YAML subset
skills/parley-design-check/lib/artifacts.js    PDS artifact and DTCG token readers, and colour maths
skills/parley-design-check/lib/css.js          the T1 SOURCE scanner
skills/parley-design-check/lib/engine.js       capability, tier gating, waivers, conformance, verdicts
skills/parley-design-check/lib/detectors/      one module per detector
skills/parley-design-check/test/               the suite and its fixtures
```

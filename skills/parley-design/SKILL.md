---
name: parley-design
description: "Produce a design system with several independent participants and then apply it, without the result reading as machine-made. Use when a Parley Deck idea creates a new visual world, changes a ratified design rule, or needs an interface audited against a contract instead of against taste. Vendor- and surface-agnostic companion add-on to the parley-deck skill: it ships the PDS/1.0 protocol (typed design artifacts, distinctness and coherence gates, evidence tiers, rule authority, waivers, conformance levels) as pure markdown with zero runtime dependencies, and it never changes canonical artifact ownership."
---

# parley-design

Use this optional add-on to propose directions, critique them, and choose one whole direction. Bind it as the contract. Apply it. Audit the result against it. The PDS/1.0 doctrine in `references/PDS.md` needs only Markdown. It needs no runtime, network, or framework.

Load this skill alongside `parley-deck`. Never use it in place of `parley-deck`. Live `parley-deck/COOPERATION.md` owns phases, file ownership, quorum, and terminal states. Design artifacts and gates use existing transitions and one phase cursor.

## Writing standard (ASD-STE100)

Use ASD-STE100 Issue 9 for new English prose, including work outside a Parley idea.
In an idea, follow the live writing policy. Read Appendix B if the deck has adopted it.
Respect a documented working-language override. Apply any valid `ste_output: false` exception only to its idea.

Outside an idea, read `../parley-deck/references/STE100.md`.
If absent, use `skills/parley-deck/references/STE100.md` from the same package version.
Preserve all Appendix B exemptions, including quotations, code, required syntax, and tool output. Apply STE to the surrounding prose.

Use the product brief's language and voice for interface copy. Apply STE to the design rationale and findings.

## When to use this skill

Use the full process in any of these cases:

- The project needs a new visual direction or lacks a ratified system.
- The work changes a ratified rule, foundation, or token family.
- An existing interface needs an audit against a contract.

On the fast path, one agent applies the invariants and runs the checker. Use it only for one surface in a ratified system. The change must introduce no token family, foundation, or visual direction. Greenfield work requires the full process.

Section 1 of `COOPERATION.md` requires multiple agents for Parley. The fast path claims no Parley verification and at most L1 (PDS §4 rule 8).

## When NOT to use this skill

- Use the fast path for a component that adds nothing new inside a ratified system.
- Give the Decider a findings ledger. Never issue a verdict for the Decider. A human normally decides. Do not rank, score, or judge aesthetic preference.
- Apply invariants. Never prescribe a house look. Refuse requests for a default aesthetic. A predictable category theme defeats the purpose.
- This add-on never owns Phase 5 implementation code. Never edit the core protocol here.

## Invariants — hold these before editing anything

**The honesty rule.** Never invent a metric, benchmark, testimonial, customer logo, rating, award, or person. Label missing evidence ("no benchmark measured yet"). Fabrication violates `quality`.

**Interaction-state completeness.** Declare rest, focus, pressed, and disabled for each interactive element. Add hover for pointer targets. Declare loading, empty, and error states for each element that waits. Reviewers need each state before shipment.

**The contrast floor.** WCAG 2.2 requires 4.5:1 for body text and 3:1 for large text and meaningful non-text indicators. This floor is system-blind. Changing the ratified ramp cannot excuse low contrast.

**The effect budget.** Count decorative gradient fills, shadows, glows, blurs, textures, and idle animation on each surface. Allow three per surface and one per element. Name and justify each excess in the direction's Signature. Ship motion only with a reduced-motion path.

**The precedence chain.** Apply this order: `quality` rules > ratified design system > brief > parity with existing code > model habit. "preserve structural parity", "mirror this reference", and "match the prior build" apply only below the first two levels. This limit applies to every match request.

Record each durable deck decision as a **Named Rule**. Use `**The <Name> Rule.**` and one forceful sentence. A name lets readers cite or contest a rule or identify a violation.

## Verification integrity (§15)

Locate the design record (`T0 ARTIFACT`) or parsed source (`T1 SOURCE`).
For higher tiers, locate the computed state (`T2 RENDERED`) or raster evidence (`T3 PIXEL`).
Below the rule's minimum tier, record `UNJUDGEABLE` with the reason.
For a Parley verdict, apply live `COOPERATION.md` §15 separately.
Only a non-owner may give that verdict.

For `PRIMARY`, quote the relevant authoritative passage with its stable locator. For your own check, quote the command, inputs, and relevant output.

## Dispatcher — fixed read sets

Read only the set for your phase. Each participant reads identical bytes. Add WEB (`references/WEB-ANNEX.md`) only for a web target.

| Phase (Parley home) | Read |
|---|---|
| BRIEF (Phase 0) | SKILL.md + PDS §0–§2 |
| DIVERGE (round-01) | SKILL.md + PDS §2 §4 §5 §6 + RULES.md `class: slop` + WEB |
| G1 DISTINCTNESS (facilitator, between rounds) | PDS §3 §4 + RULES.md `class: slop` |
| CRITIQUE (round-02) | SKILL.md + PDS §2 §5 §6 §7 + RULES.md (all) + WEB |
| DECIDE + GRAFT (consensus.md) | PDS §2 §3 §4 §5 §7 |
| CONTRACT (FINAL.md) | PDS §2 §9 §11 |
| APPLY (Phase 5) | SKILL.md + PDS §2 §7 + RULES.md `class: quality` + `class: system` + WEB |
| AUDIT (Phases 6–8) | SKILL.md + PDS §2 §3 §6 §7 §8 §9 + RULES.md (all) + WEB |
| SYSTEM (after Phase 8) | PDS §2 §5 §10 §11 |
| Fast path (outside Parley, §4 rule 8) | SKILL.md + RULES.md `class: quality` + `class: system` + WEB |

Use `references/RULES.md` as the sole registry. Each rule has one `pds-rule` YAML fence, with its rationale, counterexample, and remedy there. No generated copy exists, even in the checker.

## Enforcement is optional, and the doctrine is complete without it

The optional `parley-design-check` reads that registry. Its detectors check files on disk and report `rule-id — violation — remedy`.

All rules apply without the checker. Read the registry and write the same three-part findings by hand. The checker automates a subset and produces comparable reports. It reports `UNJUDGEABLE` for undecidable rules and never passes them. It refuses rule checks without the registry.

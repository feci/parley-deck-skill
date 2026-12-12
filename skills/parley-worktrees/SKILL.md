---
name: parley-worktrees
description: >-
  Allocate, name, isolate, merge, and clean up git worktrees so multiple Parley Deck
  sessions or parallel Phase-5 implementers can work over one repository without
  collisions. Use when two or more agents/sessions touch the same repo concurrently,
  when an implementation needs its own tests/installs/env/local state, or when work
  splits cleanly along a feature/file-set boundary. Vendor-, tracker-, and
  runtime-agnostic companion add-on to the parley-deck skill: it teaches worktree
  mechanics and a file-based claim discipline, and it never changes canonical artifact
  ownership (FINAL.md and IMPLEMENTATION.md stay authoritative).
---

# parley-worktrees

Use this add-on with `parley-deck` to allocate, name, isolate, merge, and remove Git worktrees. It supports concurrent Parley sessions and Phase 5 implementers in one repository.

In this worktree procedure, each implementer has a separate branch, worktree, and file boundary. This isolates untracked runtime files and exposes concurrent edits as ordinary merge conflicts. The integration branch owner tests the merged changes before they reach the default branch.

`FINAL.md` and `IMPLEMENTATION.md` retain authority. Pull requests, merge requests, and trackers mirror them. This add-on supplements `git worktree` with a claim manifest, file-set checks, and allocation through cleanup.

Load this skill alongside `parley-deck`. Never use it in place of `parley-deck`. Read the live protocol first. Follow its transport, roster, and phase rules. Apply its writing policy under §6.6 and Appendix B where adopted. The live file is `parley-deck/COOPERATION.md`.

## Writing standard (ASD-STE100)

Use ASD-STE100 Issue 9 for new English prose, including work outside a Parley idea.
In an idea, follow the live writing policy. Read Appendix B if the deck has adopted it.
Respect a documented working-language override. Apply any valid `ste_output: false` exception only to its idea.

Outside an idea, read `../parley-deck/references/STE100.md`.
If absent, use `skills/parley-deck/references/STE100.md` from the same package version.
Preserve all Appendix B exemptions, including quotations, code, required syntax, and tool output. Apply STE to the surrounding prose.

Preserve commands, branch names, paths, and allocation fields. Apply STE to integration notes.

## When to use this skill (trigger)

Use a worktree if any condition applies.

- Two or more sessions/implementers will modify the same repo concurrently.
- A Phase-5 implementation needs tests, generated files, dependency installs, or other
  local runtime state.
- Agents need different environment variables, ports, databases, caches, or branch heads.
- The work splits cleanly by feature boundary, package, service, or ownership area.

Skip worktrees if any condition applies.

- An agent writes only one owned protocol artifact and changes no code. Examples include a round, review, or signoff.
- The change is a trivial same-file edit that must be coordinated sequentially anyway.
- The base branch is not clean enough to establish a known starting point.

Before concurrent sessions start, check their declared file sets. For an intersection, refuse or warn and require an explicit recorded override (§6).

## 1. Model

Worktrees share one repository and Git object store. Each session has its own working directory, index, `HEAD`, and checked-out branch. Git can expose competing edits as merge conflicts.

```bash
git worktree list
git rev-parse --git-common-dir   # the shared .git all worktrees point at
```

Apply these rules.

- Each worktree has its own working tree, index, `HEAD`, and branch.
- All worktrees share the object database and refs through the common `.git` directory.
- Give each agent a unique branch. Git permits only one checkout of a branch at a time.
- Keep `.env.local`, SQLite files, build output, and installation directories inside each working tree for isolation. Files in the common `.git` directory are shared.
- Repository refs such as `refs/stash` are shared. Avoid `git stash` and force-push between agents. Prefer WIP commits on the agent's branch.

## 2. Layout and naming (DECISION: sibling dir, NEVER inside `.git/`)

Put worktrees in a sibling directory beside the base repository. Set `$PARLEY_WORKTREES_DIR` to override the default `../worktrees`.

```text
../worktrees/<slug>-design                 branch idea/<slug>
../worktrees/<slug>-r01-<agent-id>         branch idea/<slug>/round-01-<agent-id>   (optional round isolation)
../worktrees/<slug>-integration            branch integration/<slug>
../worktrees/<slug>-impl-<agent-id>        branch feature/<slug>/<agent-id>
```

Branch naming:

```text
idea/<slug>                       design branch, one owner / integration worktree
idea/<slug>/round-01-<agent-id>   optional isolated round branch (one per agent)
integration/<slug>                staging branch for parallel implementation
feature/<slug>/<agent-id>         per-implementer feature branch
```

> Use the sibling directory for checkouts. Git reserves `.git/worktrees/` for administrative metadata. Never put a checkout there.

Use the idea slug for `<slug>`. Use the stable roster ID for `<agent-id>`, for example `agent-a` or `agent-b`. Exclude human usernames, email addresses, and absolute home paths from branch and worktree names.

## 3. Lifecycle command sequences

Start in the base repository unless the example shows `cd`. Replace `origin` and `main` with the actual remote and default branch. Use the project checks in `FINAL.md` or `IMPLEMENTATION.md` for `<test command>` and `<lint command>`.

### 3.1 Preflight

```bash
git status --short                 # base repo must be clean enough to branch from
git fetch origin                   # refresh remote-tracking refs
git worktree list                  # see what already exists (do not duplicate)
mkdir -p "${PARLEY_WORKTREES_DIR:-../worktrees}"
```

### 3.2 Optional round isolation (design rounds)

For optional round isolation, branch one worktree per agent from the design branch. Each agent writes only its own artifact and commits on its own sub-branch. The design-branch owner merges these branches.

```bash
# existing-or-create: adopt the round sub-branch if a concurrent agent already
# made it, otherwise create it off the design branch (see §3.3 for the pattern)
git worktree add "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-r01-<agent-id>" idea/<slug>/round-01-<agent-id> 2>/dev/null \
  || git worktree add -b idea/<slug>/round-01-<agent-id> \
       "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-r01-<agent-id>" \
       origin/idea/<slug>

cd "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-r01-<agent-id>"
git status --short
# ... agent writes ONLY its own round file under parley-deck/ideas/<slug>/round-01/ ...
git add parley-deck/ideas/<slug>/round-01/<agent-id>.md
git commit -m "[<agent-id>] <slug>: round-01 analysis"
git push -u origin idea/<slug>/round-01-<agent-id>

# design-branch owner merges sub-branches (keeps rounds independent, one design branch)
cd "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-design"
git fetch origin
git merge --no-ff origin/idea/<slug>/round-01-<agent-id> \
  -m "[<agent-id>] <slug>: merge <agent-id> round-01"
git push origin idea/<slug>
```

> If the base worktree already has `idea/<slug>` checked out, use it for design. Never check out the same branch in a second worktree at the same time.

### 3.3 Provision Phase-5 implementer worktrees

Use an integration branch and one feature branch per implementer. Never put two agents directly on the same `feature/<slug>` branch.

```bash
# create the integration branch + worktree off the default branch.
# Existing-or-create: a concurrent agent/facilitator may have already created
# integration/<slug>. Try to CHECK OUT the existing branch first; only create
# it (-b ... origin/main) if it does not yet exist. The bare `-b` form aborts
# when the branch already exists, so it is never the first attempt here.
git fetch origin
git worktree add "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-integration" integration/<slug> 2>/dev/null \
  || git worktree add -b integration/<slug> \
       "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-integration" \
       origin/main
# push only when we just created the branch (a no-op / fast-forward otherwise)
git -C "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-integration" \
  push -u origin integration/<slug>

# one worktree per implementer, branched off the integration branch.
# Same existing-or-create guard: if a runtime or earlier attempt already made
# feature/<slug>/<agent-id>, adopt it; otherwise create it off integration/<slug>.
git worktree add "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-impl-<agent-id>" feature/<slug>/<agent-id> 2>/dev/null \
  || git worktree add -b feature/<slug>/<agent-id> \
       "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-impl-<agent-id>" \
       integration/<slug>
```

> Use `git worktree add "<path>" <branch> 2>/dev/null || git worktree add -b <branch> "<path>" <base>` when a branch may already exist. The first command adopts the existing branch. The fallback creates the branch from the base ref. Use this pattern for integration, implementer, and optional round branches (§3.2).

### 3.4 Isolate runtime + scope files (per implementer worktree)

```bash
cd "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-impl-<agent-id>"

# per-worktree env (gitignored — see §3.7). Copy the repo's template, then apply any
# per-worktree overrides (ports, DB names, cache dirs) the manifest assigns.
cp ../../<repo>/.env.example .env.local

# optional sparse-checkout guardrail: limit the visible tree to this agent's boundary
git sparse-checkout init --cone
git sparse-checkout set <pkg-paths> parley-deck/ideas/<slug>

# submodules are per-worktree state — initialize them in THIS worktree
git submodule update --init --recursive
git submodule status --recursive
```

Sparse-checkout limits visible files and edits. The scope comes from `FINAL.md` and `IMPLEMENTATION.md`.

Each worktree needs its own submodule checkout state. If agents edit submodule branches, give each agent its own branch in the submodule. Never share a detached submodule worktree for writes.

### 3.5 Implement (per implementer worktree)

```bash
cd "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-impl-<agent-id>"
git status --short
# ... edit only the files in this agent's claimed boundary + its own IMPLEMENTATION.md row ...
git add <changed-files>
git commit -m "[<agent-id>] <slug>: implement <boundary>"
git push -u origin feature/<slug>/<agent-id>
```

### 3.6 Integrate (staging -> test -> default branch)

The integration owner merges implementer branches one at a time. Run the project checks before merging to the default branch.

```bash
cd "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-integration"
git fetch origin

git merge --no-ff origin/feature/<slug>/<agent-id> \
  -m "[<agent-id>] <slug>: integrate <agent-id> implementation"
# ... repeat for each implementer branch ...

git status --short
git log --oneline --decorate --max-count=12

<test command>     # the repo's REAL checks from FINAL.md / IMPLEMENTATION.md
<lint command>
```

Record each merge in `## Integration log` (§5). For PR/MR transport, normally open a request from `integration/<slug>` to the default branch. The normal PR/MR procedure excludes a local fast-forward to the default branch.

Keep the canonical record in the Parley files. The PR/MR commands are optional. Use the host CLI if available, otherwise use the host UI. Set the base to the default branch, for example `main`.

Set the head to `integration/<slug>`. Link `parley-deck/ideas/<slug>/IMPLEMENTATION.md` in the body.

### 3.7 Required `.gitignore`

Never commit per-worktree runtime state.

```gitignore
.env.local
.env.*.local
*.sqlite
*.sqlite3
*.sqlite-journal
.worktree-state/
```

### 3.8 Cleanup

Check each worktree before removal. Confirm that it is clean or that you deliberately preserved its work.

```bash
git -C "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-impl-<agent-id>" status --short
git worktree list

git worktree remove "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-impl-<agent-id>"

# Confirm that integration/<slug> contains the feature branch tip before either deletion.
# Proceed only after exit 0. On a non-zero exit, stop and keep both branches.
git merge-base --is-ancestor feature/<slug>/<agent-id> integration/<slug> \
  && git -C "${PARLEY_WORKTREES_DIR:-../worktrees}/<slug>-integration" \
    branch -d feature/<slug>/<agent-id> \
  && git push origin --delete feature/<slug>/<agent-id>
```

> **Branch deletion.** Before either deletion, run `git merge-base --is-ancestor feature/<slug>/<agent-id> integration/<slug>`. Proceed only after exit 0. Chain both deletions with `&&` so a non-zero exit stops local and remote deletion. On a non-zero exit, merge the branch into `integration/<slug>` or leave it unmerged.

> With an upstream, `git branch -d` checks the branch against its upstream, not `HEAD`. Section 3.5 sets that upstream with `git push -u`, so `-d` does not confirm a merge into `integration/<slug>`. Without an upstream, `-d` checks `HEAD`, so `-d` from the base repository usually fails with "not fully merged". After exit 0, prefer `git branch -d` from the integration worktree with `git -C <integration-worktree>` or `cd`.

> If you must delete from elsewhere, verify that the feature branch was pushed and merged into `integration/<slug>`. Confirm that integration reached the default branch or that its PR/MR merged. Only then use `git branch -D feature/<slug>/<agent-id>`. Forced deletion skips the merge check and can drop unmerged commits.

### 3.9 Prune & repair

```bash
git worktree prune     # drop metadata for worktrees whose dirs were deleted manually
git worktree list      # confirm no stale entries remain
git worktree repair    # fix bookkeeping if a worktree dir was MOVED (not deleted)
```

## 4. Decision rules

Use worktrees when sessions touch the same repository concurrently or work splits cleanly by feature, package, service, or ownership. Also use them for Phase 5 tests, installations, generated files, or other local state. Use worktrees when agents need different environments, ports, databases, caches, or branch heads.

Skip worktrees for a single owned protocol file without code or a trivial sequential edit to one file. Skip them if the base is unclean.

Before concurrent work starts on intersecting claims, refuse or warn and require an explicit recorded override. Split the boundaries or serialize the overlapping edits through the integration owner (§6).

Design rounds can use ordinary branches for single owned artifacts. Strongly prefer worktrees for concurrent Phase 5 implementation.

By default, merge feature branches into `integration/<slug>`. A repository may use its own branch convention. Record that mapping in `IMPLEMENTATION.md` so all agents use the same base.

## 5. Coordination manifest (the lock layer)

Add the allocation table to the idea's `IMPLEMENTATION.md`. Use it as the lock manifest. Do not create a separate claim document.

```markdown
## Worktree allocation

Base branch: integration/<slug>
Integration worktree: ../worktrees/<slug>-integration

| Boundary (file set)  | Owner      | Branch                    | Worktree                            | Status  |
| -------------------- | ---------- | ------------------------- | ----------------------------------- | ------- |
| <pkg/paths or globs> | <agent-id> | feature/<slug>/<agent-id> | ../worktrees/<slug>-impl-<agent-id> | claimed |
| <pkg/paths or globs> | <agent-id> | feature/<slug>/<agent-id> | ../worktrees/<slug>-impl-<agent-id> | open    |

## Integration log

- <date> <agent-id>: merged feature/<slug>/<agent-id> at <sha>; checks: <command / result>.
```

For a Parley verdict on a merge check, apply live `COOPERATION.md` §15.
Use the integration log to locate the merge commit and its check.
Only a non-owner may give the verdict in its own record.
For `PRIMARY`, quote your check command, its inputs at that commit, and the relevant output.
You can also quote the relevant passage of an authoritative record with its stable locator.

A row moves from `open` to `claimed`, `in-progress`, `review`, then `done`. Use `review` after the integration merge and `done` after removal or pruning. During a build interruption, `paused` can retain the claim and worktree without active build resources.

Claim rule:

- Claim only your own row or an `open` row. Leave another agent's `claimed` or `in-progress` row alone.
- Name the branch, worktree path, and file boundary in the claim.
- If two agents need the same files, split their boundaries before implementation so the file sets are disjoint. Alternatively, serialize those edits through the integration owner.
- Git reports competing edits in `IMPLEMENTATION.md`. After a conflict, the losing writer reads the current file, selects an unclaimed boundary, and retries.

With `parley-tracker`, each subtask ticket carries a `worktree: { path, branch, base }` field. The `status`, `assignee`, and `worktree` edit records the equivalent claim in the ticket. The subtask files serve as the lock manifest. Neither form needs a claim server.

## 6. File-set disjointness rule

File sets determine which work can run concurrently.

> Separate worktrees with disjoint file sets have no file merge conflicts. Intersecting sets cannot guarantee a conflict-free merge.

Apply the boundary rules below.

- Define each claimed boundary in the §5 manifest with paths or globs.
- Before provisioning a concurrent worktree, compare its file set with every claimed boundary. For any intersection, refuse or warn and require an explicit recorded override (§4).
- Split the file sets again or serialize the overlap on one branch through the integration owner.
- Prefer vertical slices with disjoint file sets. With `parley-tracker`, the ticket's `files` field defines the boundary. The worktree isolates it.

Sparse-checkout and submodule scopes limit visibility. They cannot establish disjointness or change the canonical scope. Check ownership in the manifest.

### 6.1 Intersection helper (do not hand-roll the check)

Expand each boundary's `files` globs against the tree. Report every common path before provisioning a second concurrent worktree. A non-empty report triggers the refusal or warning.

```bash
# Usage: ./overlap.sh "<globs for boundary A>" "<globs for boundary B>"
#   globs are space-separated, relative to the repo root, e.g.
#   ./overlap.sh "pkg/api/** docs/api.md" "pkg/web/** docs/api.md"
# Exit 0 = disjoint (safe); exit 1 = overlap (refuse/warn + record an override).
set -euo pipefail
expand() { git ls-files -- $1 | sort -u; }   # tracked files matching the globs
overlap="$(comm -12 <(expand "$1") <(expand "$2"))"
if [ -n "$overlap" ]; then
  echo "OVERLAP — boundaries are NOT disjoint:"; echo "$overlap"; exit 1
fi
echo "disjoint"; exit 0
```

```python
# Same check in Python (use when globs must match untracked/not-yet-created paths too).
# Disjoint -> exit 0; overlap -> prints the shared paths and exits 1.
import glob, sys
def expand(globs):
    out = set()
    for g in globs.split():
        out |= set(glob.glob(g, recursive=True))
    return out
a, b = expand(sys.argv[1]), expand(sys.argv[2])
shared = sorted(a & b)
if shared:
    print("OVERLAP — boundaries are NOT disjoint:"); print("\n".join(shared)); sys.exit(1)
print("disjoint")
```

Both helpers compare two `files` glob lists and report their intersection. For any intersection, split the boundaries or serialize the edits through the integration owner (§4).

## 7. Runtime detect-and-adopt

Agent IDEs and CLIs may create a worktree for the branch. In that case, use these steps.

- Run `git worktree list` to find the runtime's worktree. Adopt it. Record its path and branch in the allocation row or ticket's `worktree` field. Never create a second worktree for that branch.
- Apply the claim, disjointness check, lifecycle, and cleanup rules.
- Keep Git and the runtime responsible for their worktree mechanics.

Record the actual runtime path verbatim in the manifest, even when it differs from the preferred layout. Leave the worktree there.

## 8. Pitfalls

- Git refuses a second checkout of the same branch. Give each agent a unique `feature/<slug>/<agent-id>`.
- New worktrees lack untracked `.env.local`, SQLite files, and caches. Copy the repository templates and apply worktree-specific overrides (§3.4).
- Manual directory deletion with `rm -rf` can leave metadata that prevents branch removal. Run `git worktree prune`. Launch-budget configuration can report `historical worktree is unavailable` for a missing directory that Git still lists.
- If a directory moved, run `git worktree repair`.
- `refs/stash`, branch deletion, and force-push affect other worktrees. Avoid `git stash` and force-push between agents. Use WIP commits on the agent's branch. Coordinate any force-push.
- Initialize submodules in each worktree with `git submodule update --init --recursive`.
- An IDE can index both the base repository and `../worktrees/`, duplicating results and CPU work. Exclude the worktrees root in the editor.
- Installs can regenerate `go.sum`, `package-lock.json`, and similar lock files. Serialize dependency changes or regenerate the lock file once on integration after the merges.
- Different ports, database names, and caches can cause false test results. Record different ports, databases, caches, and test temporary directories in `IMPLEMENTATION.md`.
- Sparse-checkout and submodules limit visible files. Use the manifest for canonical ownership.

## 9. Relationship to Parley Deck core

This add-on defines worktree allocation and integration. Keep canonical ownership in Parley Deck. Never edit the core protocol from this add-on. A core change requires a separate protocol-change idea.

Apply these local rules.

- Parallel implementers may use Git worktrees.
- Coordinate in the shared `IMPLEMENTATION.md` allocation table. Merge through an integration branch.
- Keep `FINAL.md` and `IMPLEMENTATION.md` authoritative. External PR/MR and tracker records are mirrors.

This add-on defines commands, naming, integration, sparse-checkout, submodules, environment isolation, claims, file sets, and troubleshooting. This keeps the core protocol short. The worktree procedures can change independently of the core protocol.

## Quick reference

```text
preflight   git status --short && git fetch origin && git worktree list && mkdir -p ../worktrees
integration git worktree add ../worktrees/<slug>-integration integration/<slug> 2>/dev/null \
              || git worktree add -b integration/<slug> ../worktrees/<slug>-integration origin/main   # existing-or-create
provision   git worktree add ../worktrees/<slug>-impl-<agent-id> feature/<slug>/<agent-id> 2>/dev/null \
              || git worktree add -b feature/<slug>/<agent-id> ../worktrees/<slug>-impl-<agent-id> integration/<slug>
isolate     cp ../../<repo>/.env.example .env.local
            git sparse-checkout init --cone && git sparse-checkout set <pkg-paths> parley-deck/ideas/<slug>
            git submodule update --init --recursive
disjoint?   ./overlap.sh "<globs A>" "<globs B>"   # §6.1: exit 1 = overlap (refuse/warn)
integrate   cd ../worktrees/<slug>-integration
            git merge --no-ff origin/feature/<slug>/<agent-id> -m "[<agent-id>] <slug>: integrate"
            <test command> ; <lint command>
cleanup     git worktree remove ../worktrees/<slug>-impl-<agent-id>
            git merge-base --is-ancestor feature/<slug>/<agent-id> integration/<slug> \
              && git -C ../worktrees/<slug>-integration branch -d feature/<slug>/<agent-id>   # -d checks upstream when set; -D only after merge verified
prune       git worktree prune
repair      git worktree repair
```

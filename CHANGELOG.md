# Changelog

## Drafting 1.3.0

Documentation only (no format change; spec stays 3.2.0).

- `drafting/DRAFTING.md` 1.3.0: adds three optional identity rows to group 4 (Expression) of the field table — `identity.prism.personality.characterBrief`, `identity.prism.selfImage.{identityStatement, feelingDescriptors}`, and `identity.prism.physique.{permitted, posture, referenceURL}`.

## 3.2.0

Minor. 3.0.0 and 3.1.0 documents stay valid. See `migrations/3.1.0-to-3.2.0.md`.

**What a rule protects, and what its words mean** (inside `content_hash`)
- `rules[].protects`: the facts or principles a rule exists to protect, by `claim_id`, `pillar_id`, `term_id` or JSON pointer. Explains the rule; no check reads it.
- `voice.terms[]`: governed terms, the brand's own definitions of words it uses in its own sense, with a scope note and brand-judged examples. `rules[].rubric.term_refs` names the terms a judged rule depends on.
- `narrative.pillars[].pillar_id`: a stable identifier for a pillar.

**The address of an affirmation** (outside `content_hash`)
- `draft_provenance.affirmations[]`: who affirmed a rule or a field of brand meaning, and when.

**Validation**
- `spec_version` accepts `"3.2.0"`. A document that declares an earlier version cannot carry a 3.2.0 field.
- New invariants 13 (what a rule protects is a fact or principle) and 14 (affirmations are well-formed authority claims). Invariant 2 covers the new ids, which share one namespace with claims; invariant 5 covers examples cited by governed terms.
- The summary drops a public rule's `protects` entries that point into excluded material.
- Versioning (SPEC.md section 15): a new optional field inside `content_hash`, or a new invariant, is a minor release.

**Drafting** (no format change)
- `drafting/DRAFTING.md` 1.2.0: agents write spec 3.2.0, and write in the order authority runs: facts and principles (with `claim_id` and `pillar_id`), the brand's own words (governed terms), rules saying what they protect, expression, scope. A rule that protects nothing is shown to the owner. Agents write no affirmations.

## 3.1.0

Minor. 3.0.0 documents stay valid. See `migrations/3.0.0-to-3.1.0.md`.

**Elicitation record in `draft_provenance`** (outside `content_hash`; never in a summary)
- `closeness_ratings[]` gains `answered_by` (required in 3.1.0: the rater is part of what a closeness rating is), `basis` (`intended` or `current`) and `exemplars_known`. `closeness` keeps its type, `number | null`; its description now says what it is: a fact about a judgment, never a score of the brand.
- New `contrast_sets[]`: choices among fixed probe lines for one delta zone (most like us, least like us, or none of these), with the participant's reason.
- New `retests[]`: a contrast set shown again to the same participant. Agreement is computed by whoever reads the record, never stored.
- New `competitor_ratings[]`: a participant's placement of a named competitor on the archetypes, recorded as the brand's perception, never as a measure of the competitor.
- `reactions[]` gains `set_id`, linking a reaction to its contrast set.
- `anchors` may be empty: archetypes are reference points, not a complete map of brand meaning.

**Validation**
- `spec_version` accepts `"3.0.0"` and `"3.1.0"`. A document that declares 3.0.0 cannot carry a 3.1.0 field, so a declared version is always true.
- New invariant 12: the elicitation record is consistent (SPEC.md section 12). Invariant 2 also covers `set_id`.

**Tooling** (no format change)
- The open checker, `@ramoira/schema/checker`: `checkItem(schema, item, context)` checks one content item against a 3.0.0 schema and returns a verdict event in the `record.schema.json` format. Exact and structural rules run deterministically; judged rules run only through a judge the caller supplies, and are `void` unless the judge quotes the item and cites the rule's own rubric. No option selects, skips or tunes rules. Results are always `tooling_only`; a candidate schema or a public summary gives `not_certifiable`. See `checker/README.md`. No change to the format.
- The validator is installable as a package, `@ramoira/schema`, from GitHub (`npm install github:ramoira/brand-schema-spec#<commit>`): it builds to `dist/` on install and exports `validateDocument`, `computeContentHash`, `extractSummary` and the three JSON Schemas. No change to the format.

## 3.0.0

Breaking. See `migrations/2.0.0-to-3.0.0.md`.

**A schema carries meaning, never results**
- Removed `certified`, `confidence`, `schema_contract_version`, the `certified` workflow state, and per-component `_component` / `_version`.
- Every object is closed (`additionalProperties: false`), so no result-bearing field can be added.
- New `record.schema.json`: the open format for verdict events and adoption records. Results live there, never in the schema.

**Rule registry**
- New top-level `rules`: every prohibition and requirement, each with `rule_id`, `check_class` (`deterministic_exact`, `deterministic_structural`, `judged_bounded`), `severity`, and scoping by surface, market, situation, modality and visibility.
- All v2 forbidden lists, `*Permitted: false` flags and severity-registry strings moved into it. Layers keep facts and density only.
- A `judged_bounded` rule must cite an approved and a rejected example, or a rail with both an example and an anti-example.
- `violationResponse` is no longer stored; it follows from severity.

**Version binding**
- New `ramoira.content_hash`: SHA-256 over the RFC 8785 canonical form of the rules and five layers. `schema_version` is a label.
- New `ramoira.ratification` pointer (`null` until the brand ratifies). `owner_verified` renamed `account_owner_verified`.

**Drafting**
- New `draft_provenance` (outside the hash; never in a summary): method, participants, anchors, delta answers, per-field inheritance status, owner reactions.
- New `schema_type: archetype` with an `archetype` block (delta zones as JSON pointers).
- Rules and examples record provenance. Inherited rules must be affirmed, and rubric examples must be judged by the brand, before a schema can be ratified.

**Layers**
- One approved-claims list: `narrative.semiotic.denotative.claims` (merges `functionalClaims` and `commercial.claims.approved`).
- Examples gain `example_id`, `judged_by`, `source`, `captured_at`; rails gain `rail_id`.
- New `governance.situations` (when, as distinct from where); `governance.surfaces` consolidates the three v2 surface-rule lists.
- Shared anchored scales for `formality`, `warmth` and `vocabularyLevel`.
- `humourStyle` becomes `{style, frequency?}` and absorbs `humourPermitted`. `pricing.style` is open vocabulary.
- Removed: personality dimension scores, `relationship.mode`, `powerDynamic`, `aspirationalDelta`, `layerHierarchy`, `identity.summary`, `contentTest`, `preflight`, webhooks and routing. `depictedArchetype` renamed `depictedCustomer`. New `narrative.guidance` for questions without examples.

**Summary**
- Includes every public rule and all of identity, narrative and voice, including rejected examples, context variants, rails, myth evolution and pillars, identically at every tier.
- Excludes by default only the commercial and governance layers, private rules and `sacredBoundary`; the brand opts in with `ramoira.summary_opt_in`.

**Repository**
- Reference validator rewritten (`validation/`, TypeScript on Node.js 22.18+): JSON Schema plus invariants 1–11, `content_hash` and summary tools, and a test suite.
- Examples replaced with fictional brands: `corvane/` and an illustrative `archetype-template/`. The Rolex and Little Rituals examples were removed: both are real brands, and a schema written about a brand that ratified nothing is not that brand's schema.
- Private implementation paths removed from the repository.

## 2.0.x — deprecation notices ahead of 3.0.0

Documentation only. The v2.0.0 format and its validators are unchanged.

- `certified` and `confidence` are deprecated and will be removed in 3.0.0. Neither field says anything about quality, ratification or conformance. Both are dropped from the examples and templates; validators still accept them for v2 compatibility.
- The spec no longer names a private implementation as its source of truth. `SPEC.md` and the JSON Schemas in this repository are normative.
- The "Studio tier value" rationale for summary exclusions is withdrawn. The fields stay excluded in v2 for compatibility and become includable at every tier in 3.0.0.
- The Rolex example is marked as an unratified illustration, not Rolex's schema and not a reference implementation. It will be replaced in 3.0.0.
- A generated schema is described as a candidate until the brand ratifies it.

## 2.0.0

Component architecture: identity, narrative, voice, commercial, governance.

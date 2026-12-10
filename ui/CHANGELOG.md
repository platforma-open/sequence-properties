# @platforma-open/MiLaboratories.sequence-properties.ui

## 1.9.0

### Patch Changes

- 3846b3e: Update the block SDK to 1.97.
- Updated dependencies [2d63eea]
- Updated dependencies [3846b3e]
  - @platforma-open/milaboratories.sequence-properties.model@1.9.0

## 1.8.9

### Patch Changes

- @platforma-open/milaboratories.sequence-properties.model@1.8.9

## 1.8.8

### Patch Changes

- @platforma-open/milaboratories.sequence-properties.model@1.8.8

## 1.8.7

### Patch Changes

- @platforma-open/milaboratories.sequence-properties.model@1.8.7

## 1.8.6

### Patch Changes

- @platforma-open/milaboratories.sequence-properties.model@1.8.6

## 1.8.5

### Patch Changes

- @platforma-open/milaboratories.sequence-properties.model@1.8.5

## 1.8.4

### Patch Changes

- @platforma-open/milaboratories.sequence-properties.model@1.8.4

## 1.8.3

### Patch Changes

- @platforma-open/milaboratories.sequence-properties.model@1.8.3

## 1.8.2

### Patch Changes

- f9352ac: Keep the block subtitle in sync with the chosen input's current label
  - @platforma-open/milaboratories.sequence-properties.model@1.8.2

## 1.8.1

### Patch Changes

- d9afe4f: Compute the block label without the UI

  The trace label is now the custom block label or "Sequence Properties", computed by the
  model, so opening the block no longer changes its arguments and a block that was never
  opened gets the same label. The input dataset (or subset) name moves to the subtitle only,
  written when the user picks the input; it was already part of the inherited upstream trace.
  Existing blocks show as stale once after the update because the arguments change.

- Updated dependencies [d9afe4f]
  - @platforma-open/milaboratories.sequence-properties.model@1.8.1

## 1.8.0

### Minor Changes

- d32a5ac: Update the SDK and accept a subset filter (e.g. a Repertoire Labeling label or Lead Selection picks) with the input dataset. The dataset list is built with buildDatasetOptions (requireEnrichments: false). The subset restricts the input before the analysis, so properties are computed only for its entities, and dataset-level summaries (e.g. median CDR3 length) describe the subset. Outputs of a subset run carry pl7.app/inputSubset in their domain and a trace rooted in the subset, so their labels name it; the default subtitle names the subset too. Unfiltered runs are unchanged.

### Patch Changes

- Updated dependencies [d32a5ac]
  - @platforma-open/milaboratories.sequence-properties.model@1.8.0

## 1.5.1

### Patch Changes

- 2212f7a: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.
- Updated dependencies [2212f7a]
  - @platforma-open/milaboratories.sequence-properties.model@1.4.1

## 1.5.0

### Minor Changes

- 6696896: Fix inverted TCR chain labels. Chain letter A is the D-recombining chain, so for TCRAB it is beta and for TCRGD it is delta — CDR3 and full-chain column labels, and the partial-coverage info messages, named the other chain. PColumn names and chain domains are unchanged; only labels move.

  Per-chain CDR3 descriptions no longer name antibody loops (CDR-H3 / CDR-L3) on TCR input.

  Adds a Tengo unit test covering the chain-letter to label mapping for all three receptors, and wires `pl-tengo test` into the workflow package so it runs.

  Orders paired-chain columns by the receptor's spoken naming — alpha before beta, gamma before delta — instead of by chain slot. IG keeps heavy before light. The default scatter and histogram source stays on chain A.

  Derives the chain slot from the locus on bulk input instead of assuming chain A. Bulk TCRAlpha, TCRGamma, IGLight, IGKappa and IGLambda datasets were labelled as their paired partner; their emitted scClonotypeChain domain now reads B rather than A.

## 1.4.2

### Patch Changes

- 849d8eb: Migrate onto the structurer and upgrade the SDK

  The block now follows the canonical `block-tools structure` layout on
  block-tools 2.14.3, with the SDK bumped to model/ui-vue 1.83.x, workflow-tengo
  6.8.3, tengo-builder 4.0.23 and test 1.83.2.

  Two changes are visible outside the block:

  - **A new `kind` component** declares the block's identity and its init-params
    contract. `BlockParams` is `{ inputAnchor?: PlRef }`, so a project template
    can seed a new instance with the dataset to analyse. Every other field in the
    block's data is view state and still defaults.
  - **`block` is now a slim facade.** It publishes with no dependencies, bundles
    the whole block into `dist/` plus `block-pack/`, and exports
    `SequencePropertiesBlockPointer` for consumers that add the block from code.

  `@platforma-sdk/ui-vue` is on 1.83.3, which publishes the component
  declaration files its own type entry re-exports again — 1.83.1 had dropped
  them and broke the facade build.

- Updated dependencies [849d8eb]
  - @platforma-open/milaboratories.sequence-properties.model@1.4.0

## 1.4.1

### Patch Changes

- f966ff5: Support `synthetic-repertoire-profiler` (amplicon) variant datasets:

  - `detectMode` now recognizes the profiler's `pl7.app/variantKey` axis (axis domain `pl7.app/repertoire/extractionRunId`) as a new `"amplicon"` mode, instead of falling through to the "no recognized sequence key axis" panic.
  - Amplicon runs the same whole-sequence physicochemical computation as peptide mode (the Python engine runs it under its `peptide` path), reading the whole-variant amino-acid sequence (`pl7.app/feature: "amplicon-sequence"`).
  - Output property columns (and the AA-fraction column) are labeled with the `amplicon-sequence` feature instead of `peptide`, so they attach to the correct entity.
  - The UI's default scatter/histogram axes are amplicon-aware (charge / hydrophobicity on the `amplicon-sequence` feature).

  Per-region properties for amplicon (using the profiler's region subsequences) are out of scope here — whole-sequence descriptors only.

- Updated dependencies [f966ff5]
  - @platforma-open/milaboratories.sequence-properties.model@1.3.2

## 1.4.0

### Minor Changes

- 082b684: Info-message alerts on the Main tab now have a close button. Dismissals
  follow the firing: hidden while the message is in the workflow output,
  surface fresh if the workflow stops emitting it and later re-emits.
  State lives in a module-scope UI ref — persists across in-block
  navigation, resets on project close, block reload, or app restart.

### Patch Changes

- Updated dependencies [082b684]
  - @platforma-open/milaboratories.sequence-properties.model@1.3.1

## 1.3.0

### Minor Changes

- aa281ac: Per-instance trace label, broader plot pickers, locked-in test coverage.

  - **Trace label is per-instance.** The workflow's `pl7.app/trace.label` resolves to `customBlockLabel || defaultBlockLabel || "Sequence Properties"` (centralised in `model/src/label.ts`). Two sequence-properties blocks on the same dataset show distinguishable entries in Lead Selection and other downstream pickers once the user customises the `PlBlockPage` subtitle. Same pattern as clonotype-clustering and titeseq-analysis PR #13.
  - **Scatter and Histogram metadata pickers accept own-block columns.** Filter, Grouping/Color, Highlight, Size, Tab, Tooltip, Label, and Additional-curves now treat every column in the property pframe as a candidate — own scalars and upstream metadata alike. Users can color the Property Relationships scatter by Aromaticity while plotting Charge vs Hydrophobicity. X/Y axis defaults unchanged.
  - **Migration backfill.** A new `Ver_2026_05_18` step fills the new label fields onto projects tagged at the deployed `Ver_2026_05_05`, preserving any interim-deployed value via `?? ""`. Without the split, already-V2 projects would skip the migration and the workflow would receive `args.customBlockLabel === undefined`.
  - **Test coverage.** Model vitest locks the resolution chain (6 cases) and the migration backfill (4 cases). A subprocess-based Python byte-compare test guards Python output determinism. `build.yaml` enables `test: true` so block-level tests exercise on every PR.

### Patch Changes

- Updated dependencies [aa281ac]
  - @platforma-open/milaboratories.sequence-properties.model@1.3.0

## 1.2.4

### Patch Changes

- 8646592: update dependencies
- Updated dependencies [8646592]
  - @platforma-open/milaboratories.sequence-properties.model@1.2.4

## 1.2.3

### Patch Changes

- 7cb0850: Refactor to fix CID conflicts between block instances with identical inputs and to align outputs with exports.

  - Workflow: split per-block work out of the deferred render template so it dedups across block instances. The process template is renamed `info.tpl.tengo` and now only assembles the info blob from Python stats; xsv.importFile and pFrame building moved into `main.tpl.tengo` where `blockId`/trace are stamped at the spec layer.
  - Unified pFrame: the same pFrame is now published as both the block's UI output and the result-pool export — one canonical resource, two consumers. All calculated properties (charge, GRAVY, MW, pI, extinction coefficients, instability, aliphatic, aromaticity, ΔCharge) are exported, not just those flagged `isScore`.
  - Columns library: drop bespoke `pl7.app/isOutput` annotation in favor of `pl7.app/trace` for own-block identification in the UI. Public surface simplified to `buildColumns`, `aaFractionColumn`, `cloneSpec`.
  - Table: downgrade to PlAgDataTableV2 with the block's own columns only — fixed, predictable column list — until V3 default-visibility rules stabilize for the multi-source layout this block needs.
  - Clone-id / variant-key axis now visible by default in the table — it's the join key the user reads against the property values.
  - Plot pages: `dataColumnPredicate` filters by trace instead of `isOutput`.
  - Description: broadened to reflect the block's general utility beyond Lead Selection ranking.

- Updated dependencies [7cb0850]
  - @platforma-open/milaboratories.sequence-properties.model@1.2.3

## 1.2.2

### Patch Changes

- 73b4e4d: Enable linker usage to show plot options
- Updated dependencies [73b4e4d]
  - @platforma-open/milaboratories.sequence-properties.model@1.2.2

## 1.2.1

### Patch Changes

- 0c6ed9c: Minor fixes
- Updated dependencies [0c6ed9c]
  - @platforma-open/milaboratories.sequence-properties.model@1.2.1

## 1.2.0

### Minor Changes

- c6e975d: Add Scatterplot and Histogram tabs to the Sequence Properties block. Both
  panels read the existing `propertiesPf` p-frame and pick modality-aware
  defaults: peptide charge / hydrophobicity in peptide mode, chain "A" CDR3
  charge / hydrophobicity in antibody/TCR mode. Axis pickers list every
  numeric scalar PColumn emitted by the run, excluding the 2-axis AA fraction
  column. R21 / R21a reference line at GRAVY = 0 deferred — see
  docs/spec-deviations.md SD-009.

### Patch Changes

- Updated dependencies [c6e975d]
  - @platforma-open/milaboratories.sequence-properties.model@1.2.0

## 1.1.3

### Patch Changes

- 74fbd0d: Reset the properties-table state (column visibility, sort, filters) when the user picks a different input dataset. Persisted state from the previous anchor referenced columns that no longer exist in the new view, which made every column appear default-visible after a switch. Implemented via a `setInput` callback wired to the dropdown's `@update:model-value` (matches the convention in `clonotype-clustering` and avoids the false-positive resets that a `watch` on `inputAnchor` would trigger when the SDK replaces the entire `data` object on server patches).

## 1.1.2

### Patch Changes

- 9d628d9: **Workflow (SD-008):** Derive receptor from `pl7.app/vdj/chain` when `pl7.app/vdj/receptor` is absent. Bulk MiXCR axes carry the chain key (`IGHeavy`, `IGLight`, `TCRAlpha`, `TCRBeta`, `TCRGamma`, `TCRDelta`) without the receptor key, which previously fired R13b's "Receptor type not detected" warning on every bulk run. Detection precedence now: axis receptor → axis chain → per-column receptor → per-column chain → IG default + warning. Inputs that carry receptor explicitly are unaffected.

  **Model:** Default-visible single upstream amino-acid sequence column matching the analysed coverage tier — peptide (`pl7.app/sequence`, feature=peptide) for peptide mode; full-chain VDJRegion (`pl7.app/vdj/sequence`, feature=VDJRegion or VDJRegionInFrame, chain A) for `full_chain` tier; CDR3 (`pl7.app/vdj/sequence`, feature=CDR3, chain A) for `cdr3_only` and `partial` tiers. Chain B (light / beta / delta) and secondary alleles stay available via the column picker.

  **UI:** Move the "Input dataset" picker into a Settings slide-out drawer (matches the convention used by clonotype-clustering and other sibling blocks). Drawer auto-opens on first load when no input is selected, auto-closes when the workflow starts running.

  **Software:** Switch the Python runenv from `runenv-python-3:3.12.10` to `runenv-python-3:3.12.10-scientific-slim`. The scientific-slim image now ships biopython, so the per-block dependency install is faster and matches the convention used by sibling python blocks (e.g. `titeseq-analysis`).

- Updated dependencies [9d628d9]
  - @platforma-open/milaboratories.sequence-properties.model@1.1.2

## 1.1.1

### Patch Changes

- bb07f98: Rename all package scopes from `MiLaboratories.sequence-properties` to `milaboratories.sequence-properties`. npm registry rejects new package names with uppercase letters, which blocked the first publish. Lowercase form aligns with the existing `@platforma-open/milaboratories.*` convention used by sibling blocks. Also corrects the GitHub URL in the block manifest to point at the actual repo (`platforma-open/sequence-properties`).
- Updated dependencies [bb07f98]
  - @platforma-open/milaboratories.sequence-properties.model@1.1.1

## 1.1.0

### Minor Changes

- 1059d80: Initial release of the Sequence Properties block.

  Computes physico-chemical properties (charge, pI, GRAVY, MW, extinction
  coefficients, instability and aliphatic indices, aromaticity, AA composition)
  for peptide and antibody/TCR sequence inputs. The block auto-detects modality
  from the input axes and degrades gracefully on partial coverage: CDR3
  properties when CDR3 is present, full-chain VH/VL when all seven IMGT regions
  are exported, and Fv-level properties when both chains reconstruct. An R11c
  heuristic flags likely VHH/single-domain inputs.

  Property math uses BioPython ProtParam + IsoelectricPoint with IPC 2.0 pKa
  overrides — peptide set for peptide and CDR3 inputs, protein set for full
  VH/VL. Charge and pI round to 3 decimals at the output boundary; combined
  with sorted Tengo iteration, canonical-JSON resources, and sorted TSV writes,
  output bytes hash identically across runs so the block joins the dedup path.

  M3 validation is locked down by `tests/unit/test_m3_validation.py` (38 cases:
  ≥5 VH pI, ≥2 VL pI, Fv on ≥2 paired chains, ≥10 CDR-H3 charge, ≥3 CDR-L3
  charge, ≥3 VH aliphatic) against pinned IPC 2.0 webserver values and an
  independent Henderson-Hasselbalch reference.

  Block title is the static "Sequence Properties"; the selected input dataset
  appears as the subtitle.

### Patch Changes

- Updated dependencies [1059d80]
  - @platforma-open/MiLaboratories.sequence-properties.model@1.1.0

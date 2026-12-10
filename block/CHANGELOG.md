## 1.0.0

## 1.9.0

### Patch Changes

- 2d63eea: Declare `applyParams`, the inverse of `templateParams`: it writes the input dataset and subset from params onto the block's data and keeps the plot settings and custom label.
- 3846b3e: Update the block SDK to 1.97.

## 1.8.9

### Patch Changes

- b13f902: Update workflow SDK

## 1.8.8

### Patch Changes

- 44ee37e: Read, compute and write the table in bounded batches, in input row order, so peak memory no longer grows with the number of clones or the sequence length: under 1.2 GiB in all measured runs, up to 100M paired antibodies and 200M peptides. The compute step requests a fixed 8 GiB, and the table export and imports use the SDK's input-volume sizing; the peptide `aa_fraction` import uses a memory slope of 8 instead of 10.

## 1.8.7

### Patch Changes

- a41e74b: Size the compute-properties step's memory request from the input's clone count instead of a fixed 48 GiB, so multi-million-clone inputs get the memory they need and small inputs request less. The request has a 12 GiB floor; backends that cannot evaluate resource formulas keep the static 48 GiB.

## 1.8.6

### Patch Changes

- cab1a25: Raise the compute-properties memory request from 12 GiB to 48 GiB; peak memory scales with clone count.

## 1.8.5

### Patch Changes

- 2de5d7d: Republish the block kind under a new version so the block can release. The kind source and the version stored in the block registry had drifted apart, which blocked publishing.

## 1.8.4

### Patch Changes

- 38f6001: Amplicon scFV support

## 1.8.3

### Patch Changes

- a6fde63: Score centroid datasets from Sequence Clustering when the clustered dataset came from Amplicon Profiling. In peptide and amplicon modes the block now reads the amino-acid sequence column marked `pl7.app/isMainSequence`, and falls back to the `peptide` / `amplicon-sequence` feature columns for data without the marker. Before, a centroid dataset clustered on a region failed with "amplicon mode detected but no whole-variant amino-acid sequence column".

  Update the SDK to 1.88 (model 1.88.0, ui-vue 1.88.3, workflow-tengo 6.22.0) and the toolchain to Node 24.22.1 and pnpm 12.

## 1.8.2

## 1.8.1

## 1.8.0

### Minor Changes

- d32a5ac: Update the SDK and accept a subset filter (e.g. a Repertoire Labeling label or Lead Selection picks) with the input dataset. The dataset list is built with buildDatasetOptions (requireEnrichments: false). The subset restricts the input before the analysis, so properties are computed only for its entities, and dataset-level summaries (e.g. median CDR3 length) describe the subset. Outputs of a subset run carry pl7.app/inputSubset in their domain and a trace rooted in the subset, so their labels name it; the default subtitle names the subset too. Unfiltered runs are unchanged.

## 1.7.3

### Patch Changes

- 2212f7a: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.

## 1.7.2

### Patch Changes

- f9d6200: Update SDK: PlAgDataTable no longer recreates its grid in an endless loop

## 1.7.1

### Patch Changes

- 02bc181: Remove old docs

## 1.7.0

### Minor Changes

- 6696896: Fix inverted TCR chain labels. Chain letter A is the D-recombining chain, so for TCRAB it is beta and for TCRGD it is delta — CDR3 and full-chain column labels, and the partial-coverage info messages, named the other chain. PColumn names and chain domains are unchanged; only labels move.

  Per-chain CDR3 descriptions no longer name antibody loops (CDR-H3 / CDR-L3) on TCR input.

  Adds a Tengo unit test covering the chain-letter to label mapping for all three receptors, and wires `pl-tengo test` into the workflow package so it runs.

  Orders paired-chain columns by the receptor's spoken naming — alpha before beta, gamma before delta — instead of by chain slot. IG keeps heavy before light. The default scatter and histogram source stays on chain A.

  Derives the chain slot from the locus on bulk input instead of assuming chain A. Bulk TCRAlpha, TCRGamma, IGLight, IGKappa and IGLambda datasets were labelled as their paired partner; their emitted scClonotypeChain domain now reads B rather than A.

## 1.6.0

### Minor Changes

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

- c340cab: Read the input's declared `pl7.app/modality` instead of guessing from the run-id key

  `synthetic-repertoire-profiler` runs one pipeline over both antibody/TCR parents and designed
  libraries, and everything it emits sits on the modality-neutral `pl7.app/variantKey` axis. It
  keeps the same `pl7.app/repertoire/extractionRunId` key in both cases, so a VDJ run used to be
  read as amplicon and scanned as one whole sequence — its FR1–FR4 regions, CDR3 included, were
  never used.

  The profiler now declares which kind of repertoire it produced in the entity-axis domain, and
  this block reads that declaration: `vdj` takes the per-region antibody/TCR path, `amplicon` the
  whole-sequence path. A VDJ run therefore gets CDR3 charge and hydrophobicity, and full-chain
  properties, the same as MiXCR input does.

  Datasets with no declaration keep the previous behaviour exactly, so projects made before the
  declaration landed are unaffected.

  Two smaller things follow from it. A declared VDJ input carries no receptor — the profiler has
  none to emit, since germline auto-detect builds its reference from the user's own parent
  sequences — so the "receptor not detected" notice no longer tells those users to pick a MiXCR
  preset they never used; it says the labels defaulted to the antibody convention and that only
  labels are affected. And modality detection moved into its own workflow module so it could be
  unit-tested; `pnpm test` on the workflow package now runs those tests.

## 1.5.2

### Patch Changes

- Updated dependencies [f966ff5]
  - @platforma-open/milaboratories.sequence-properties.model@1.3.2
  - @platforma-open/milaboratories.sequence-properties.workflow@1.3.3
  - @platforma-open/milaboratories.sequence-properties.ui@1.4.1

## 1.5.1

### Patch Changes

- Updated dependencies [4d59c02]
  - @platforma-open/milaboratories.sequence-properties.workflow@1.3.2

## 1.5.0

### Minor Changes

- 082b684: Info-message alerts on the Main tab now have a close button. Dismissals
  follow the firing: hidden while the message is in the workflow output,
  surface fresh if the workflow stops emitting it and later re-emits.
  State lives in a module-scope UI ref — persists across in-block
  navigation, resets on project close, block reload, or app restart.

### Patch Changes

- Updated dependencies [082b684]
  - @platforma-open/milaboratories.sequence-properties.ui@1.4.0
  - @platforma-open/milaboratories.sequence-properties.workflow@1.3.1
  - @platforma-open/milaboratories.sequence-properties.model@1.3.1

## 1.4.0

### Minor Changes

- aa281ac: Per-instance trace label, broader plot pickers, locked-in test coverage.

  - **Trace label is per-instance.** The workflow's `pl7.app/trace.label` resolves to `customBlockLabel || defaultBlockLabel || "Sequence Properties"` (centralised in `model/src/label.ts`). Two sequence-properties blocks on the same dataset show distinguishable entries in Lead Selection and other downstream pickers once the user customises the `PlBlockPage` subtitle. Same pattern as clonotype-clustering and titeseq-analysis PR #13.
  - **Scatter and Histogram metadata pickers accept own-block columns.** Filter, Grouping/Color, Highlight, Size, Tab, Tooltip, Label, and Additional-curves now treat every column in the property pframe as a candidate — own scalars and upstream metadata alike. Users can color the Property Relationships scatter by Aromaticity while plotting Charge vs Hydrophobicity. X/Y axis defaults unchanged.
  - **Migration backfill.** A new `Ver_2026_05_18` step fills the new label fields onto projects tagged at the deployed `Ver_2026_05_05`, preserving any interim-deployed value via `?? ""`. Without the split, already-V2 projects would skip the migration and the workflow would receive `args.customBlockLabel === undefined`.
  - **Test coverage.** Model vitest locks the resolution chain (6 cases) and the migration backfill (4 cases). A subprocess-based Python byte-compare test guards Python output determinism. `build.yaml` enables `test: true` so block-level tests exercise on every PR.

### Patch Changes

- Updated dependencies [aa281ac]
  - @platforma-open/milaboratories.sequence-properties.workflow@1.3.0
  - @platforma-open/milaboratories.sequence-properties.model@1.3.0
  - @platforma-open/milaboratories.sequence-properties.ui@1.3.0

## 1.3.4

### Patch Changes

- Updated dependencies [8646592]
  - @platforma-open/milaboratories.sequence-properties.ui@1.2.4
  - @platforma-open/milaboratories.sequence-properties.model@1.2.4

## 1.3.3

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
  - @platforma-open/milaboratories.sequence-properties.workflow@1.2.2
  - @platforma-open/milaboratories.sequence-properties.model@1.2.3
  - @platforma-open/milaboratories.sequence-properties.ui@1.2.3

## 1.3.2

### Patch Changes

- Updated dependencies [73b4e4d]
  - @platforma-open/milaboratories.sequence-properties.workflow@1.2.1
  - @platforma-open/milaboratories.sequence-properties.model@1.2.2
  - @platforma-open/milaboratories.sequence-properties.ui@1.2.2

## 1.3.1

### Patch Changes

- Updated dependencies [0c6ed9c]
  - @platforma-open/milaboratories.sequence-properties.model@1.2.1
  - @platforma-open/milaboratories.sequence-properties.ui@1.2.1

## 1.3.0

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
  - @platforma-open/milaboratories.sequence-properties.ui@1.2.0

## 1.2.0

### Minor Changes

- a3eaf4b: Add ΔCharge (pH 7.4 → 6.0) metric — `pl7.app/chargeShift` — emitted at peptide, CDR3 (per chain), and Fv scopes. Captures pH-switching capacity (FcRn recycling, endosomal release); negative values mean the molecule gains positive charge on acidification, the productive direction for histidine-driven pH switching. Histidine dominates the metric (~−0.46 per His; pKa ~6.0 sits in the window). Domain carries the pH endpoints (`pl7.app/pH/from`, `pl7.app/pH/to`) so additional pH pairs can land later without breaking the v1 column identity. Default-visible alongside the static charge column at each scope; not marked `isScore` (interpretive, not a Lead Selection ranking criterion).

  Performance: cache per-sequence `_prepare`, `ProteinAnalysis`, and `IsoelectricPoint` via a `SequenceContext` so each sequence does the BioPython setup work once instead of per-property. Pipeline reuses the full-chain context for the Fv pass (one `IsoelectricPoint(IPC2_PROTEIN, include_cys=False)` shared between `charge_at_pH(7.0)` and pI bisection per chain). DataFrames are built columnarly (dict-of-lists) instead of via list-of-dicts. Output is byte-identical to pre-refactor on the corpus tests; ~1.7× faster on per-property micro-bench, end-to-end ~40k peptides/s and ~10k antibody-clones/s with full-chain + Fv. CDR3 chain-mode byte-stability tests added.

### Patch Changes

- Updated dependencies [a3eaf4b]
  - @platforma-open/milaboratories.sequence-properties.workflow@1.2.0

## 1.1.3

### Patch Changes

- Updated dependencies [74fbd0d]
  - @platforma-open/milaboratories.sequence-properties.ui@1.1.3

## 1.1.2

### Patch Changes

- Updated dependencies [9d628d9]
  - @platforma-open/milaboratories.sequence-properties.workflow@1.1.2
  - @platforma-open/milaboratories.sequence-properties.model@1.1.2
  - @platforma-open/milaboratories.sequence-properties.ui@1.1.2

## 1.1.1

### Patch Changes

- bb07f98: Rename all package scopes from `MiLaboratories.sequence-properties` to `milaboratories.sequence-properties`. npm registry rejects new package names with uppercase letters, which blocked the first publish. Lowercase form aligns with the existing `@platforma-open/milaboratories.*` convention used by sibling blocks. Also corrects the GitHub URL in the block manifest to point at the actual repo (`platforma-open/sequence-properties`).
- Updated dependencies [bb07f98]
  - @platforma-open/milaboratories.sequence-properties.workflow@1.1.1
  - @platforma-open/milaboratories.sequence-properties.model@1.1.1
  - @platforma-open/milaboratories.sequence-properties.ui@1.1.1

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
  - @platforma-open/MiLaboratories.sequence-properties.ui@1.1.0
  - @platforma-open/MiLaboratories.sequence-properties.workflow@1.1.0

Initial scaffold of `sequence-properties` block: model (BlockModelV3), Tengo workflow with modality detection and region collection, UI (PlBlockPage + PlAgDataTableV2), Python stub for property computation.

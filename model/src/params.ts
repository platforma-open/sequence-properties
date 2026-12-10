import type { BlockParams } from "@platforma-open/milaboratories.sequence-properties.kind";
import type { PlRef } from "@platforma-sdk/model";
import { createPlDataTableStateV2, plRefsEqual } from "@platforma-sdk/model";
import type { BlockData } from "./types";

/**
 * The kind's params of this data: the input dataset and its subset. The label fields and the
 * table / plot states stay out: they are view state, not configuration a template carries.
 */
export function templateParams(data: BlockData): BlockParams {
  return { inputAnchor: data.inputAnchor, filterRef: data.filterRef };
}

/**
 * The inverse of {@link templateParams}: the params' input and subset written onto `data`. Both
 * are whole, so an absent one is unset. The rest is kept, except when the input or subset changes:
 * then the table state and the input's label are reset, as when the user picks another input in
 * the UI. The UI writes the new input's label again once the input is among its options.
 */
export function applyParams(data: BlockData, params: BlockParams): BlockData {
  const sameInput =
    sameRef(data.inputAnchor, params.inputAnchor) && sameRef(data.filterRef, params.filterRef);
  return {
    ...data,
    inputAnchor: params.inputAnchor,
    filterRef: params.filterRef,
    ...(!sameInput && { tableState: createPlDataTableStateV2(), subtitleLabel: "" }),
  };
}

// Internals

function sameRef(a: PlRef | undefined, b: PlRef | undefined): boolean {
  if (a === undefined || b === undefined) return a === b;
  return plRefsEqual(a, b, true);
}

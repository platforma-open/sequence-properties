import type { BlockParams } from "@platforma-open/milaboratories.sequence-properties.kind";
import type { PlDataTableStateV2, PlRef, PTableColumnId } from "@platforma-sdk/model";
import {
  canonicalizeJson,
  createDefaultPTableParams,
  createGlobalPObjectId,
  createPlDataTableStateV2,
} from "@platforma-sdk/model";
import { describe, expect, it } from "vitest";
import { blockDataModel } from "./dataModel";
import { applyParams, templateParams } from "./params";
import type { BlockData } from "./types";

const defaults = (): BlockData => blockDataModel.getDefaultData().data;

/** Params as the block receives them: they cross a JSON boundary, which drops undefined keys. */
const viaJson = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const ref = (blockId: string, name: string): PlRef => ({ __isRef: true, blockId, name });

const peptides = ref("upstream1", "pl7.app/variantKey/anchor");
const clonotypes = ref("upstream2", "pl7.app/vdj/clonotypeKey/anchor");
const subset = ref("labeling1", "pl7.app/subset/selected");

// A block in use: input and subset picked, a table column hidden, the plots configured, a custom label.
function filled(): BlockData {
  // A table the user has looked at: a cached grid state for its source, a hidden column.
  const hydrophobicity: PTableColumnId = {
    type: "column",
    id: createGlobalPObjectId("properties", "hydrophobicity"),
  };
  const tableState: PlDataTableStateV2 = {
    ...createPlDataTableStateV2(),
    stateCache: [
      {
        sourceId: "source1",
        gridState: {
          columnVisibility: { hiddenColIds: [canonicalizeJson<PTableColumnId>(hydrophobicity)] },
        },
        sorting: null,
        hiddenColIds: [hydrophobicity],
        sheetsState: [],
        filtersState: null,
        defaultFiltersState: null,
        searchString: "",
      },
    ],
    pTableParams: { ...createDefaultPTableParams(), sourceId: "source1" },
  };
  return {
    ...defaults(),
    inputAnchor: peptides,
    filterRef: subset,
    tableState,
    customBlockLabel: "Selected peptides",
    subtitleLabel: "Peptides / Selected",
    graphStateScatter: {
      title: "Property Relationships",
      template: "dots",
      currentTab: "axes",
      layersSettings: { dots: { dotFill: "#ff0000" } },
    },
    graphStateHistogram: {
      title: "Charge histogram",
      template: "bins",
      currentTab: null,
      layersSettings: { bins: { fillColor: "#99e099" } },
    },
  };
}

const paramsCases: [string, BlockParams][] = [
  ["empty", {}],
  ["input only", { inputAnchor: clonotypes }],
  ["input and subset", { inputAnchor: peptides, filterRef: subset }],
];

const dataCases: [string, () => BlockData][] = [
  ["defaults", defaults],
  ["filled", filled],
];

describe("applyParams laws", () => {
  for (const [dataName, data] of dataCases) {
    for (const [paramsName, params] of paramsCases) {
      it(`templateParams(applyParams(d, p)) does not depend on d: ${dataName} data, ${paramsName} params`, () => {
        const p = viaJson(params);
        expect(viaJson(templateParams(applyParams(data(), p)))).toEqual(
          viaJson(templateParams(applyParams(defaults(), p))),
        );
      });
    }

    it(`applyParams(d, templateParams(d)) equals d: ${dataName} data`, () => {
      const d = data();
      expect(applyParams(d, viaJson(templateParams(d)))).toEqual(d);
    });
  }
});

describe("applyParams", () => {
  it("on defaults gives what init(params) gave before applyParams was declared", () => {
    for (const [, params] of paramsCases) {
      const p = viaJson(params);
      expect(applyParams(defaults(), p)).toEqual({
        inputAnchor: p.inputAnchor,
        filterRef: p.filterRef,
        tableState: createPlDataTableStateV2(),
        customBlockLabel: "",
        subtitleLabel: "",
        graphStateScatter: { title: "Property Relationships", template: "dots", currentTab: null },
        graphStateHistogram: {
          title: "Property Distribution",
          template: "bins",
          currentTab: null,
          layersSettings: { bins: { fillColor: "#99e099" } },
        },
      });
    }
  });

  it("keeps view state and labels when the input stays the same", () => {
    const d = filled();
    const result = applyParams(d, viaJson({ inputAnchor: peptides, filterRef: subset }));
    expect(result).toEqual(d);
  });

  it("unsets the subset when the params leave it out", () => {
    const result = applyParams(filled(), viaJson({ inputAnchor: peptides }));
    expect(result.inputAnchor).toEqual(peptides);
    expect(result.filterRef).toBeUndefined();
  });

  it("resets the table state and the input's label when the input changes, keeps the rest", () => {
    const d = filled();
    const result = applyParams(d, viaJson({ inputAnchor: clonotypes }));
    expect(result.inputAnchor).toEqual(clonotypes);
    expect(result.filterRef).toBeUndefined();
    expect(result.tableState).toEqual(createPlDataTableStateV2());
    expect(result.subtitleLabel).toBe("");
    expect(result.customBlockLabel).toBe(d.customBlockLabel);
    expect(result.graphStateScatter).toEqual(d.graphStateScatter);
    expect(result.graphStateHistogram).toEqual(d.graphStateHistogram);
  });
});

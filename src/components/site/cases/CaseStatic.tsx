"use client";

/* A project's case, rendered into the HTML of its own page (/work/<id>), so the text is there without JavaScript and
   for search engines. The home page loads the same components lazily, in its modal (load.tsx). */
import type { ComponentType } from "react";
import type { ProjectId } from "@/lib/works";
import { CaseGdsStudio } from "./CaseGdsStudio";
import { CaseGrundfos } from "./CaseGrundfos";
import { CaseMaerskDesignSystem } from "./CaseMaerskDesignSystem";
import { CaseMarketView } from "./CaseMarketView";
import { CaseMicroFrontends } from "./CaseMicroFrontends";
import { CasePerronMylder } from "./CasePerronMylder";
import { CaseSchedules } from "./CaseSchedules";
import { CaseSoftwareFactory } from "./CaseSoftwareFactory";
import { CaseVendorMasterData } from "./CaseVendorMasterData";

const CASES: Record<ProjectId, ComponentType> = {
  studio: CaseGdsStudio,
  "grundfos-ds": CaseGrundfos,
  "maersk-ds": CaseMaerskDesignSystem,
  "perron-mylder": CasePerronMylder,
  "market-view": CaseMarketView,
  schedules: CaseSchedules,
  vendor: CaseVendorMasterData,
  factory: CaseSoftwareFactory,
  "vml-map": CaseMicroFrontends,
};

export function CaseStatic({ id }: { id: ProjectId }) {
  const C = CASES[id];
  return <C />;
}

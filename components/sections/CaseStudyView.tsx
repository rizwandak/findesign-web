"use client";

import React from "react";
import type { CaseStudyItem } from "@/data/case-studies";
import { FilkomMerchandiseView } from "./case-studies/FilkomMerchandiseView";
import { StandardCaseStudyView } from "./case-studies/StandardCaseStudyView";

export function CaseStudyView({ study }: { study: CaseStudyItem }) {
  switch (study.layout) {
    case "filkom-merchandise":
      return <FilkomMerchandiseView study={study} />;
    default:
      return <StandardCaseStudyView study={study} />;
  }
}

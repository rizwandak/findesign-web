"use client";

import React from "react";
import type { ServiceItem } from "@/data/services";
import { BannerWisudaView } from "./services/BannerWisudaView";
import { FotoWisudaView } from "./services/FotoWisudaView";
import { StandardServiceView } from "./services/StandardServiceView";

export function ServiceDetailView({ service }: { service: ServiceItem }) {
  switch (service.layout) {
    case "banner-wisuda":
      return <BannerWisudaView service={service} />;
    case "foto-wisuda":
      return <FotoWisudaView service={service} />;
    default:
      return <StandardServiceView service={service} />;
  }
}

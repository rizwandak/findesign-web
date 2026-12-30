"use client";

import React from "react";
import type { ServiceItem } from "@/data/services";
import type { PhotoGalleryItem } from "@/data/foto-wisuda";
import { BannerWisudaView } from "./services/BannerWisudaView";
import { FotoWisudaView } from "./services/FotoWisudaView";
import { StandardServiceView } from "./services/StandardServiceView";

export function ServiceDetailView({
  service,
  fotoGallery,
}: {
  service: ServiceItem;
  fotoGallery?: PhotoGalleryItem[];
}) {
  switch (service.layout) {
    case "banner-wisuda":
      return <BannerWisudaView service={service} />;
    case "foto-wisuda":
      return <FotoWisudaView service={service} galleryItems={fotoGallery} />;
    default:
      return <StandardServiceView service={service} />;
  }
}

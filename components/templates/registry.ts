import type { ComponentType } from "react";
import type { PageTemplateId } from "@/data/templates";

// Metadata stays in data/templates.ts so the catalog never imports site components.
export const templateLoaders = {
  "tsumugi-kikaku": () =>
    import("./corporate/tsumugi-kikaku/corporate-template").then((m) => m.CorporateTemplate),
  "komorebi-clinic": () =>
    import("./clinic/komorebi-clinic/clinic-template").then((m) => m.ClinicTemplate),
  "men-to-dashi-ito": () =>
    import("./restaurant/men-to-dashi-ito/restaurant-template").then((m) => m.RestaurantTemplate),
  "tonari-no-soumu": () =>
    import("./service/tonari-no-soumu/service-template").then((m) => m.ServiceTemplate),
  "shigoto-daicho": () =>
    import("./admin/shigoto-daicho/admin-template").then((m) => m.AdminTemplate),
} satisfies Record<PageTemplateId, () => Promise<ComponentType>>;

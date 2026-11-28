import { buttonDesigns } from "@/data/design/button";
import { formDesigns } from "@/data/design/form";
import { cardDesigns } from "@/data/design/card";
import { listDesigns } from "@/data/design/list";
import { tableDesigns } from "@/data/design/table";
import { navigationDesigns } from "@/data/design/navigation";
import { headerDesigns } from "@/data/design/header";
import { footerDesigns } from "@/data/design/footer";
import { modalDesigns } from "@/data/design/modal";
import { accordionDesigns } from "@/data/design/accordion";
import { typographyDesigns } from "@/data/design/typography";
import { searchDesigns } from "@/data/design/search";
import { feedbackDesigns } from "@/data/design/feedback";
import { bannerDesigns } from "@/data/design/banner";
import { carouselDesigns } from "@/data/design/carousel";
import { dataDisplayDesigns } from "@/data/design/data-display";
import { badgeDesigns } from "@/data/design/badge";
import { layoutDesigns } from "@/data/design/layout";
import { backgroundDesigns } from "@/data/design/background";
import { animationDesigns } from "@/data/design/animation";
import { heroDesigns } from "@/data/design/hero";
import type { Design } from "@/data/design/types";

export type { Design } from "@/data/design/types";

export const designs: Design[] = [
  ...buttonDesigns,
  ...formDesigns,
  ...cardDesigns,
  ...listDesigns,
  ...tableDesigns,
  ...navigationDesigns,
  ...headerDesigns,
  ...footerDesigns,
  ...modalDesigns,
  ...accordionDesigns,
  ...typographyDesigns,
  ...searchDesigns,
  ...feedbackDesigns,
  ...bannerDesigns,
  ...carouselDesigns,
  ...dataDisplayDesigns,
  ...badgeDesigns,
  ...layoutDesigns,
  ...backgroundDesigns,
  ...animationDesigns,
  ...heroDesigns,
];

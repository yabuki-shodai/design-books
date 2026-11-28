import { HeroCopy, HeroPhoto, type HeroProps, type HeroImageProps } from "./hero-primitives";
import type { ReactNode } from "react";
export function HealthcareHero(
  props: HeroProps &
    HeroImageProps & { reservation?: ReactNode; phone?: ReactNode; access?: ReactNode },
) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-healthcare ${props.className ?? ""}`}>
        <div className="hj-clinic-main">
          <div className="hj-clinic-photo">
            <HeroPhoto {...props} />
          </div>
          <div className="hj-clinic-copy">
            <HeroCopy {...props} />
            <div className="hj-clinic-actions">
              {props.reservation}
              {props.phone}
            </div>
            {props.access}
          </div>
        </div>
        <div className="hj-clinic-guide">{props.children}</div>
      </section>
    </div>
  );
}

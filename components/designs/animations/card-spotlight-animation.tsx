import { ServiceCard, type ServiceCardProps } from "./service-card";
export function CardSpotlightAnimation(props: ServiceCardProps) {
  return <ServiceCard {...props} effect="spotlight" />;
}

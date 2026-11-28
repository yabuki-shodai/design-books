import { ServiceCard, type ServiceCardProps } from "./service-card";
export function CardBorderAnimation(props: ServiceCardProps) {
  return <ServiceCard {...props} effect="border" />;
}

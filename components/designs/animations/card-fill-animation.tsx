import { ServiceCard, type ServiceCardProps } from "./service-card";
export function CardFillAnimation(props: ServiceCardProps) {
  return <ServiceCard {...props} effect="fill" />;
}

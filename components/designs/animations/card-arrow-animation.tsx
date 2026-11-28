import { ServiceCard, type ServiceCardProps } from "./service-card";
export function CardArrowAnimation(props: ServiceCardProps) {
  return <ServiceCard {...props} effect="arrow" />;
}

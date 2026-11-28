import { ServiceCard, type ServiceCardProps } from "./service-card";
export function CardImageExpand(props: ServiceCardProps) {
  return <ServiceCard {...props} effect="image" />;
}

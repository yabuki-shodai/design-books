import { ServiceCard, type ServiceCardProps } from "./service-card";
export function CardContentReveal(props: ServiceCardProps) {
  return <ServiceCard {...props} effect="content" />;
}

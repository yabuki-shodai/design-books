import { ServiceCard, type ServiceCardProps } from "./service-card";
export function CardIconAnimation(props: ServiceCardProps) {
  return <ServiceCard {...props} effect="icon" />;
}

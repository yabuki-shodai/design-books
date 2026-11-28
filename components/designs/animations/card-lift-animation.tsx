import { ServiceCard, type ServiceCardProps } from "./service-card";
export function CardLiftAnimation(props: ServiceCardProps) {
  return <ServiceCard {...props} effect="lift" />;
}

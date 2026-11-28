import { ServiceCard, type ServiceCardProps } from "./service-card";
export function CardTiltAnimation(props: ServiceCardProps) {
  return <ServiceCard {...props} effect="tilt" />;
}

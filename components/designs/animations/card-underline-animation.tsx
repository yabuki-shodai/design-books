import { ServiceCard, type ServiceCardProps } from "./service-card";
export function CardUnderlineAnimation(props: ServiceCardProps) {
  return <ServiceCard {...props} effect="underline" />;
}

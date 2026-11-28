import { PageTransition, type PageTransitionProps } from "./page-transition";
export function PageFadeTransition(props: PageTransitionProps) {
  return <PageTransition {...props} effect="fade" />;
}

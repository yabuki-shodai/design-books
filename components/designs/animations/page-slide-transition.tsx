import { PageTransition, type PageTransitionProps } from "./page-transition";
export function PageSlideTransition(props: PageTransitionProps) {
  return <PageTransition {...props} effect="left" />;
}

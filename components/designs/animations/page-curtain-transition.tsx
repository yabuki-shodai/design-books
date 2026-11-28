import { PageTransition, type PageTransitionProps } from "./page-transition";
export function PageCurtainTransition(props: PageTransitionProps) {
  return <PageTransition {...props} effect="curtain" />;
}

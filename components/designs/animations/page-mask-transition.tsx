import { PageTransition, type PageTransitionProps } from "./page-transition";
export function PageMaskTransition(props: PageTransitionProps) {
  return <PageTransition {...props} effect="circle" />;
}

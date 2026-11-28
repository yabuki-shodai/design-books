import { ScrollCarousel } from "./scroll-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselLogoSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  { id: "logo-0", label: "SDIBlog", content: <CarouselLogoSlide name="SDIBlog" /> },
  { id: "logo-1", label: "AOYAMA", content: <CarouselLogoSlide name="AOYAMA" /> },
  { id: "logo-2", label: "NORTH", content: <CarouselLogoSlide name="NORTH" /> },
  { id: "logo-3", label: "KOMOREBI", content: <CarouselLogoSlide name="KOMOREBI" /> },
  { id: "logo-4", label: "STUDIO 24", content: <CarouselLogoSlide name="STUDIO 24" /> },
  { id: "logo-5", label: "KURUMI", content: <CarouselLogoSlide name="KURUMI" /> },
];

export function LogoCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      layout="multi"
      slidesToShow={4}
      loop
      navigation="arrows"
      showDots={false}
      {...props}
      className={` ${className}`}
    />
  );
}

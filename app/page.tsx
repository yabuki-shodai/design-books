import { CategoryList } from "@/components/commons/category-list";
import { Footer } from "@/components/commons/footer";
import { Header } from "@/components/commons/header/header";

import HeroSection from "@/components/commons/sections/hero-sections";
import { GridBackground } from "@/components/designs/backgrounds";

export default function Home() {
  return (
    <>
      <Header />
      <GridBackground>
        <HeroSection />
        <main className="mx-auto w-full max-w-6xl px-6 py-10">
          <CategoryList />
        </main>
      </GridBackground>
      <Footer />
    </>
  );
}

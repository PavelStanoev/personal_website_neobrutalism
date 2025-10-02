import Header from "@/components/header";
import HeroSection from "@/components/hero-section";

export default function Home() {
  return (
    <div className="min-h-screen flex items-start lg:items-center justify-center p-0 md:p-4">
      <div className="w-full min-h-screen md:min-h-0 lg:h-[700px] md:w-[1000px] md:max-w-[1000px] bg-background dark:bg-secondary-background overflow-hidden md:border-4 md:border-border md:shadow-[10px_10px_0_0_#000] md:rounded-[5px]">
        <div className="h-full w-full max-w-6xl mx-auto px-4 md:px-12">
          <div className="flex flex-col h-full">
            <Header />
            <div className="flex-1">
              <HeroSection />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

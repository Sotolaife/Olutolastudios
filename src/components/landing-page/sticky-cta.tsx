"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

export function StickyCta() {
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const toggleVisibility = () => {
      // Show after 40% scroll
      const scrollPercentage = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      if (scrollPercentage > 40) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-40 p-4 transition-transform duration-500 ease-in-out md:relative md:bottom-auto md:p-0",
        isVisible ? "translate-y-0" : "translate-y-full md:translate-y-0",
        {
          "hidden md:block": !isMobile && !isVisible,
          "block": isMobile || isVisible
        }
      )}
    >
      <div className="bg-gradient-to-r from-primary to-[#F75C8F] md:py-8">
        <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 rounded-lg bg-white/20 p-4 backdrop-blur-sm md:flex-row md:bg-transparent md:p-0 md:backdrop-filter-none">
          <p className="text-center font-headline text-xl font-bold text-primary-foreground md:text-2xl">
            Ready to start earning from your creative skill?
          </p>
          <Button
            size="lg"
            variant="secondary"
            asChild
            className="w-full text-primary shadow-lg transition-transform hover:scale-105 md:w-auto"
          >
            <a href="#lead-capture">Yes — Show Me The Free Intro</a>
          </Button>
        </div>
      </div>
    </div>
  );
}

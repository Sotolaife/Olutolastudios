import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlayCircle, MessageCircle } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ScrollAnimator } from "../scroll-animator";

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero");

  return (
    <section className="bg-background">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-2 md:py-24 lg:px-8">
        <div className="flex flex-col justify-center text-center md:text-left">
          <ScrollAnimator>
            <h1 className="font-headline text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl h1-clamp">
              Turn Your Creative Passion Into A Paycheck — Fast.
            </h1>
          </ScrollAnimator>
          <ScrollAnimator className="mt-6" style={{transitionDelay: '150ms'}}>
            <p className="text-lg text-muted-foreground md:text-xl">
              OLÚTỌ́LÁ Studios trains young creatives to earn real income from
              editing & design — even if you’re starting today.
            </p>
          </ScrollAnimator>
          <ScrollAnimator className="mt-10" style={{transitionDelay: '300ms'}}>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start">
              <Button size="lg" asChild className="w-full sm:w-auto transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30">
                <a href="#vsl-section">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Watch Free 7-Min Intro
                </a>
              </Button>
              <Button size="lg" variant="ghost" asChild className="w-full sm:w-auto">
                <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Get Early Access (WhatsApp)
                </a>
              </Button>
            </div>
          </ScrollAnimator>
           <ScrollAnimator className="mt-6" style={{transitionDelay: '450ms'}}>
            <p className="text-sm text-muted-foreground">
              Free intro • No payment required • 10 minutes to clarity
            </p>
          </ScrollAnimator>
        </div>

        <ScrollAnimator className="relative flex items-center justify-center">
          <div className="relative aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
            <div className="absolute inset-0 bg-primary/30 mix-blend-multiply"></div>
          </div>
        </ScrollAnimator>
      </div>
    </section>
  );
}

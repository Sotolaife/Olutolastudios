import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Section } from "../section-wrapper";
import { SectionTitle } from "../section-title";
import { ScrollAnimator } from "../scroll-animator";

export function FounderSection() {
  const founderImage = PlaceHolderImages.find((img) => img.id === "founder");

  return (
    <Section className="bg-secondary">
      <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-24">
        <ScrollAnimator className="flex justify-center">
          {founderImage && (
            <Image
              src={founderImage.imageUrl}
              alt={founderImage.description}
              width={400}
              height={400}
              className="rounded-full object-cover aspect-square shadow-2xl"
              data-ai-hint={founderImage.imageHint}
            />
          )}
        </ScrollAnimator>
        <div className="text-center md:text-left">
          <ScrollAnimator>
            <SectionTitle>Meet Olútọ́lá — The Mind Behind The Movement</SectionTitle>
          </ScrollAnimator>
          <ScrollAnimator style={{transitionDelay: '150ms'}}>
            <p className="mt-6 text-lg text-muted-foreground">
              I started as a hustling creative with no direction — charging small
              gigs and getting tired. One framework changed everything: skill,
              clarity, and the right clients. Now I train young creatives to do the
              same — faster and with more profit.
            </p>
          </ScrollAnimator>
          <ScrollAnimator style={{transitionDelay: '300ms'}}>
            <Button asChild variant="link" className="mt-6 text-primary text-lg p-0 h-auto">
              <a href="#testimonials">Read real student stories &rarr;</a>
            </Button>
          </ScrollAnimator>
        </div>
      </div>
    </Section>
  );
}

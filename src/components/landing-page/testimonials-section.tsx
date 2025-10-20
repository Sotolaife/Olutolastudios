"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Section } from "../section-wrapper";
import { SectionTitle } from "../section-title";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ScrollAnimator } from "../scroll-animator";

const testimonials = [
  {
    id: "testimonial1",
    name: "Adebayo P.",
    location: "Lagos, Nigeria",
    quote:
      "I earned ₦120k from my first client 2 months after joining. The negotiation scripts alone were worth it.",
  },
  {
    id: "testimonial2",
    name: "Fatima K.",
    location: "Abuja, Nigeria",
    quote:
      "Before this, I was just a 'video editor'. Now, I'm a creative strategist with a waiting list of clients.",
  },
  {
    id: "testimonial3",
    name: "Chinedu O.",
    location: "Remote, USA",
    quote:
      "The portfolio framework helped me land a remote job with a US-based agency. Truly life-changing.",
  },
  {
    id: "testimonial4",
    name: "Aisha B.",
    location: "Kano, Nigeria",
    quote: "I finally have the confidence to charge what I'm worth. My income has tripled in 4 months.",
  },
];

export function TestimonialsSection() {
  const testimonialImages = PlaceHolderImages.filter(p => p.id.startsWith('testimonial'));

  return (
    <Section id="testimonials" className="bg-primary/5">
      <div className="text-center">
        <ScrollAnimator>
          <SectionTitle>What Our Students Are Saying</SectionTitle>
        </ScrollAnimator>
      </div>

      <ScrollAnimator style={{transitionDelay: '150ms'}}>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
              const image = testimonialImages.find(img => img.id === testimonial.id);
              return (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full">
                    <CardContent className="flex flex-col items-start gap-6 p-6">
                      <p className="text-lg font-semibold text-foreground">
                        “{testimonial.quote}”
                      </p>
                      <div className="flex items-center gap-4">
                        {image && (
                          <Image
                            src={image.imageUrl}
                            alt={`Photo of ${testimonial.name}`}
                            width={48}
                            height={48}
                            className="rounded-full"
                            data-ai-hint={image.imageHint}
                          />
                        )}
                        <div>
                          <p className="font-bold text-foreground">
                            {testimonial.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {testimonial.location}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            )})}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </ScrollAnimator>
    </Section>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Section } from "../section-wrapper";
import { SectionTitle } from "../section-title";
import { ScrollAnimator } from "../scroll-animator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Play } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { LeadCaptureForm } from "./lead-capture-form";

export function VslSection() {
  const [showVideo, setShowVideo] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const vslThumbnail = PlaceHolderImages.find((img) => img.id === "vsl-thumbnail");

  return (
    <Section id="vsl-section" className="bg-secondary">
      <div className="text-center">
        <ScrollAnimator>
          <SectionTitle>Watch: The 7-Minute Blueprint</SectionTitle>
        </ScrollAnimator>
        <ScrollAnimator style={{ transitionDelay: "150ms" }}>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            This short training breaks down the path from creative skills to
            creative income. Watch it, then decide if our method is for you.
          </p>
        </ScrollAnimator>
      </div>

      <ScrollAnimator
        style={{ transitionDelay: "300ms" }}
        className="mt-12 max-w-4xl mx-auto"
      >
        <div className="aspect-video w-full overflow-hidden rounded-2xl shadow-2xl">
          {!showVideo && vslThumbnail ? (
            <button
              onClick={() => setShowVideo(true)}
              className="relative w-full h-full"
              aria-label="Play video"
            >
              <Image
                src={vslThumbnail.imageUrl}
                alt={vslThumbnail.description}
                layout="fill"
                objectFit="cover"
                data-ai-hint={vslThumbnail.imageHint}
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="bg-primary text-primary-foreground rounded-full h-20 w-20 flex items-center justify-center transition-transform hover:scale-110">
                  <Play className="h-10 w-10 fill-current" />
                </div>
              </div>
            </button>
          ) : (
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          )}
        </div>
      </ScrollAnimator>

      <ScrollAnimator style={{ transitionDelay: "450ms" }}>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild className="w-full sm:w-auto transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30">
            <a href="#pricing" data-event="cta_click" data-cta-name="pricing">
              I’m Ready — Take Me To Pricing
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => setOpenModal(true)}
            className="w-full sm:w-auto"
            data-event="cta_click"
            data-cta-name="waitlist_modal"
          >
            Join Waitlist (Free Tips)
          </Button>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Watch this short training — then decide.
        </p>
      </ScrollAnimator>

      <ScrollAnimator
        style={{ transitionDelay: "600ms" }}
        className="mt-12 max-w-2xl mx-auto"
      >
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>Show Transcript</AccordionTrigger>
            <AccordionContent>
              <div className="prose prose-sm max-w-none text-muted-foreground">
                <p>
                  Hey, creative! Welcome. In the next 7 minutes, I'm going to show you the exact blueprint that took me, and hundreds of my students, from struggling with random gigs to building a predictable, profitable creative business.
                </p>
                <p>
                  The problem isn't your talent. It's the system. You know how to use the software, but you don't have a system for attracting the right clients, pricing your work confidently, and building a brand that stands out.
                </p>
                <p>
                  That's what we teach at OLÚTỌ́LÁ Studios. It's not just another course. It's a career accelerator. Ready to see how? Let's dive in...
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ScrollAnimator>

      <Dialog open={openModal} onOpenChange={setOpenModal}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Join The Waitlist</DialogTitle>
            <DialogDescription>
              Get free tips and be the first to know when we open enrollment.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <LeadCaptureForm onSubmitted={() => setOpenModal(false)} />
          </div>
        </DialogContent>
      </Dialog>
    </Section>
  );
}

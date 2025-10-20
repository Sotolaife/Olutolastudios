import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Section } from "../section-wrapper";
import { ScrollAnimator } from "../scroll-animator";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    question: "Who is this for?",
    answer:
      "This is for any young creative in Nigeria (and beyond!) who knows how to use design or editing software but struggles to turn that skill into consistent, high-value income. If you're tired of small gigs and want a real business, this is for you.",
  },
  {
    question: "Do I need prior experience?",
    answer:
      "You need basic skills in at least one creative software (like Adobe Premiere, Photoshop, Figma, etc.). We don't teach you how to click buttons; we teach you how to build a profitable business around the skills you already have.",
  },
  {
    question: "How long will I have access?",
    answer:
      "You get lifetime access to all course materials and our private creative community. We're constantly updating content, and you'll get all future updates for free.",
  },
  {
    question: "Can I learn on mobile?",
    answer:
      "Yes! Our entire platform is mobile-responsive. You can watch videos, participate in the community, and access all resources from your phone, tablet, or computer.",
  },
  {
    question: "How soon can I start?",
    answer:
      "Immediately after you register, you get instant access to the entire program. You can start your journey to becoming a high-paid creative today.",
  },
  {
    question: "What happens after I register?",
    answer:
      "You'll receive an email with your login details. Once you log in, you'll find a welcome video from Olútọ́lá guiding you on the first steps to take. You'll also get an invite to our exclusive WhatsApp community.",
  },
];

export function FaqSection() {
  return (
    <Section className="bg-background">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-24">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <ScrollAnimator>
            <div className="flex flex-col items-center lg:items-start p-6 rounded-xl bg-card border">
              <ShieldCheck className="w-12 h-12 text-primary mb-4" />
              <h3 className="font-headline text-2xl font-bold">You're Covered.</h3>
              <p className="mt-2 text-muted-foreground">
                Our <strong>30-day learning guarantee</strong> ensures you get results. If you do the work and don't see an improvement, we'll give you personalized guidance or your money back.
              </p>
            </div>
          </ScrollAnimator>
        </div>
        <div className="lg:col-span-2">
          <ScrollAnimator style={{ transitionDelay: '150ms' }}>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-bold text-lg hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollAnimator>
          <ScrollAnimator style={{ transitionDelay: '300ms' }}>
            <p className="mt-8 text-center text-muted-foreground">
              Still unsure?{" "}
              <Link href="https://wa.me/" className="text-primary font-semibold hover:underline" target="_blank" rel="noopener noreferrer">
                Chat with us on WhatsApp.
              </Link>
            </p>
          </ScrollAnimator>
        </div>
      </div>
    </Section>
  );
}

"use client";
import { Section } from "../section-wrapper";
import { SectionTitle } from "../section-title";
import { ScrollAnimator } from "../scroll-animator";
import { motion } from "framer-motion";
import {
  Workflow,
  Sparkles,
  MessageSquareQuote,
  Palette,
  Goal,
  Users,
} from "lucide-react";

const benefits = [
  {
    icon: <Workflow />,
    title: "Professional editing workflow",
    details: "Project-ready in weeks",
  },
  {
    icon: <Sparkles />,
    title: "Portfolio framework",
    details: "Build 3 sellable projects",
  },
  {
    icon: <MessageSquareQuote />,
    title: "Client negotiation scripts",
    details: "Charge confidently",
  },
  {
    icon: <Palette />,
    title: "Branding mastery",
    details: "Stand out visually",
  },
  {
    icon: <Goal />,
    title: "Monetization blueprint",
    details: "Land your first client in 60 days",
  },
  {
    icon: <Users />,
    title: "Creative community",
    details: "Weekly critiques & growth sessions",
  },
];

export function BenefitsSection() {
  return (
    <Section className="bg-background">
      <div className="text-center">
        <ScrollAnimator>
          <SectionTitle>Here’s What You’ll Walk Away With</SectionTitle>
        </ScrollAnimator>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {benefits.map((benefit, index) => (
          <ScrollAnimator
            key={index}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <div className="group relative overflow-hidden rounded-xl border-2 p-6 text-center h-full transition-all duration-300 hover:border-primary hover:bg-card hover:shadow-lg">
              <div className="flex justify-center text-primary mb-4">
                {benefit.icon}
              </div>
              <h3 className="font-headline text-lg font-bold">{benefit.title}</h3>
              <p className="text-muted-foreground transition-all duration-300 group-hover:opacity-0 group-hover:-translate-y-2">
                {benefit.details}
              </p>
              <div className="absolute inset-0 flex items-center justify-center bg-primary text-primary-foreground p-4 opacity-0 transition-all duration-300 group-hover:opacity-100">
                <p className="font-semibold">{benefit.details}</p>
              </div>
            </div>
          </ScrollAnimator>
        ))}
      </div>
    </Section>
  );
}

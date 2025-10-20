import { Section } from "../section-wrapper";
import { SectionTitle } from "../section-title";
import { ScrollAnimator } from "../scroll-animator";
import { CheckCircle } from "lucide-react";

const timelinePoints = [
  {
    day: "Day 30",
    title: "Confident freelance editor charging premium rates",
  },
  {
    day: "Day 60",
    title: "A portfolio that attracts global clients",
  },
  {
    day: "Day 90",
    title: "Freedom to choose fulfilling projects",
  },
];

export function FutureVisionSection() {
  return (
    <Section className="bg-secondary relative overflow-hidden">
      <div
        className="absolute inset-0 -skew-y-3 bg-gradient-to-b from-background to-secondary"
        aria-hidden="true"
      ></div>
      <div className="relative text-center">
        <ScrollAnimator>
          <SectionTitle>What your life looks like in 90 days</SectionTitle>
        </ScrollAnimator>
      </div>
      <div className="relative mt-16 max-w-2xl mx-auto">
        <div
          className="absolute left-1/2 top-0 -bottom-12 w-1 bg-border -translate-x-1/2"
          aria-hidden="true"
        ></div>
        {timelinePoints.map((point, index) => (
          <ScrollAnimator key={index} className="relative mb-12">
            <div className="flex items-center">
              <div className="flex-1 text-right pr-8">
                {index % 2 === 0 && (
                  <div className="p-6 bg-card rounded-xl shadow-lg">
                    <h3 className="font-headline text-lg font-bold">{point.title}</h3>
                  </div>
                )}
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 bg-background p-1 rounded-full">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                  <CheckCircle className="w-5 h-5" />
                </div>
              </div>
               <div className="flex-1 text-left pl-8">
                {index % 2 !== 0 && (
                  <div className="p-6 bg-card rounded-xl shadow-lg">
                    <h3 className="font-headline text-lg font-bold">{point.title}</h3>
                  </div>
                )}
              </div>
            </div>
             <div className="absolute left-1/2 -translate-x-1/2 mt-4 text-sm font-semibold text-muted-foreground bg-secondary px-2 rounded">
                {point.day}
             </div>
          </ScrollAnimator>
        ))}
      </div>
    </Section>
  );
}

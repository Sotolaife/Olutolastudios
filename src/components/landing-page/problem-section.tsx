import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "../section-wrapper";
import { SectionTitle } from "../section-title";
import { ScrollAnimator } from "../scroll-animator";

const problems = [
  {
    title: "You’re not making consistent income",
    description: "Clients are one-off, and you’re tired of chasing.",
  },
  {
    title: "You’ve learned tools, not systems",
    description: "You can edit — but not grow.",
  },
  {
    title: "You don’t know how to find or charge premium clients",
    description: "No roadmap = no revenue.",
  },
];

export function ProblemSection() {
  return (
    <Section className="bg-background">
      <div className="text-center">
        <ScrollAnimator>
          <SectionTitle>You’re talented — but…</SectionTitle>
        </ScrollAnimator>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        {problems.map((problem, index) => (
          <ScrollAnimator key={index} style={{ transitionDelay: `${index * 150}ms` }}>
            <Card className="h-full border-2 border-transparent hover:border-primary hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{problem.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{problem.description}</p>
              </CardContent>
            </Card>
          </ScrollAnimator>
        ))}
      </div>
    </Section>
  );
}

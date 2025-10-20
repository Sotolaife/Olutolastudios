import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, WalletCards, BarChartBig } from "lucide-react";
import { Section } from "../section-wrapper";
import { SectionTitle } from "../section-title";
import { CountUp } from "../count-up";
import { ScrollAnimator } from "../scroll-animator";

const stats = [
  {
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    value: 1200,
    label: "Graduates mastering real creative skills",
    suffix: "+",
  },
  {
    icon: <WalletCards className="h-8 w-8 text-primary" />,
    value: 150000,
    label: "First project earnings from past students",
    prefix: "₦",
    suffix: "+",
  },
  {
    icon: <BarChartBig className="h-8 w-8 text-primary" />,
    value: 90,
    label: "Improved skills in 90 days",
    suffix: "%",
  },
];

export function StatsSection() {
  return (
    <Section className="bg-background">
      <div className="text-center">
        <ScrollAnimator>
          <SectionTitle>Proof It Works</SectionTitle>
        </ScrollAnimator>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, index) => (
          <ScrollAnimator key={index} style={{ transitionDelay: `${index * 150}ms` }}>
            <Card className="text-center h-full">
              <CardHeader className="items-center">
                {stat.icon}
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <p className="text-4xl font-headline font-extrabold text-foreground">
                  {stat.prefix}
                  <CountUp target={stat.value} />
                  {stat.suffix}
                </p>
                <p className="text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          </ScrollAnimator>
        ))}
      </div>
    </Section>
  );
}

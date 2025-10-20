import { Section } from "../section-wrapper";
import { SectionTitle } from "../section-title";
import { ScrollAnimator } from "../scroll-animator";
import { LeadCaptureForm } from "./lead-capture-form";
import { Card, CardContent } from "../ui/card";

export function LeadCaptureSection() {
  return (
    <Section id="lead-capture" className="bg-secondary">
      <div className="max-w-2xl mx-auto text-center">
        <ScrollAnimator>
          <SectionTitle>Start Free — Get The Intro & 3 Quick Guides</SectionTitle>
          <p className="mt-4 text-lg text-muted-foreground">
            Join our list to get the 7-min intro video and our top 3 guides on finding clients, pricing your work, and building a portfolio that sells.
          </p>
        </ScrollAnimator>
      </div>

      <ScrollAnimator style={{transitionDelay: '150ms'}} className="mt-12 max-w-2xl mx-auto">
        <Card>
          <CardContent className="p-6 sm:p-8">
            <LeadCaptureForm />
             <p className="mt-4 text-center text-xs text-muted-foreground">
              We respect your inbox. Unsubscribe anytime.
            </p>
          </CardContent>
        </Card>
      </ScrollAnimator>
    </Section>
  );
}

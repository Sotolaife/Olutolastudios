import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" aria-label="Back to homepage">
          <Logo className="h-8 w-auto text-foreground" />
        </Link>
        <Button asChild className="hidden sm:inline-flex">
          <a href="#lead-capture">Get Free Intro</a>
        </Button>
      </div>
    </header>
  );
}

"use client";

import { cn } from "@/lib/utils";
import { useRef, useEffect, useState } from 'react';

type SectionTitleProps = {
  children: React.ReactNode;
  className?: string;
};

function useInView(ref: React.RefObject<HTMLElement>) {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    
    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref]);

  return isIntersecting;
}


export function SectionTitle({ children, className }: SectionTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref);

  return (
    <h2
      ref={ref}
      className={cn(
        "font-headline text-3xl font-extrabold tracking-tight text-foreground md:text-4xl",
        "section-title-underline",
        isInView && "in-view",
        className
      )}
    >
      {children}
    </h2>
  );
}

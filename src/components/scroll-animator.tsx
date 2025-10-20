"use client";

import React, { useRef, useEffect, useState, CSSProperties } from "react";
import { cn } from "@/lib/utils";

type ScrollAnimatorProps = {
  children: React.ReactNode;
  className?: string;
  style?: CSSProperties;
};

export const ScrollAnimator = ({
  children,
  className,
  style,
}: ScrollAnimatorProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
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
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
};

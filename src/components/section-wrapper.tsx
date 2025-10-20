import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

export const Section = ({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) => {
  return (
    <section id={id} className={cn('py-16 md:py-24', className)}>
      <div className="container mx-auto max-w-7xl px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
};

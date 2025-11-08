import { cn } from '@/lib/utils';
import { Leaf } from 'lucide-react';
import type { HTMLAttributes } from 'react';

export default function ClarofiyLogo({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('font-bold text-2xl font-headline flex items-center gap-2', className)} {...props}>
      <Leaf className="h-6 w-6 text-primary"/>
      Clarofiy
    </div>
  );
}


'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import ClarofiyLogo from '../clarofiy-logo';

interface LoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  // You can add any custom props here if needed
}

const Loader = React.forwardRef<HTMLDivElement, LoaderProps>(
  ({ className, ...props }, ref) => {
    const [progress, setProgress] = React.useState(0);

    React.useEffect(() => {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1;
        });
      }, 50); // Adjust speed of loading here

      return () => clearInterval(interval);
    }, []);

    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col items-center justify-center text-center',
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-center mb-8">
            <ClarofiyLogo className='text-4xl'/>
        </div>
        <div className="w-full max-w-sm">
          <p className="text-6xl font-bold font-headline text-foreground tabular-nums">
            {progress}%
          </p>
          <div className="relative w-full h-1.5 mt-4 bg-muted overflow-hidden rounded-full">
            <div
              className="absolute top-0 left-0 h-full bg-primary"
              style={{ width: `${progress}%` }}
            >
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-primary-foreground/50 to-transparent animate-progress-shine" />
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground tracking-widest">
            LOADING...
          </p>
        </div>
      </div>
    );
  }
);

Loader.displayName = 'Loader';

export { Loader };

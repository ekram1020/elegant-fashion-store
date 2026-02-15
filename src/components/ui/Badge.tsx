import React from 'react';
import { cva } from 'class-variance-authority';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for merging tailwind classes (duplicate of Button for now if utils not present)
function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

const badgeVariants = cva(
    'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
    {
        variants: {
            variant: {
                primary: 'border-transparent bg-primary-100 text-primary-800',
                secondary: 'border-transparent bg-secondary-100 text-secondary-800',
                outline: 'text-foreground',
                destructive: 'border-transparent bg-error text-white shadow hover:bg-error/80',
                success: 'border-transparent bg-success text-white shadow',
                warning: 'border-transparent bg-warning text-white shadow',
                info: 'border-transparent bg-info text-white shadow',
                default: 'border-transparent bg-primary-600 text-white shadow hover:bg-primary-600/80',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

export type BadgeVariant = 'primary' | 'secondary' | 'outline' | 'destructive' | 'success' | 'warning' | 'info' | 'default';

export interface BadgeProps
    extends React.HTMLAttributes<HTMLDivElement> {
    variant?: BadgeVariant;
}

function Badge({ className, variant, ...props }: BadgeProps) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    );
}

export { Badge, badgeVariants };

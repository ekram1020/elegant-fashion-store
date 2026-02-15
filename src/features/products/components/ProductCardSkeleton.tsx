import React from 'react';

export const ProductCardSkeleton: React.FC = () => {
    return (
        <div className="flex flex-col h-full bg-white rounded-xl shadow-soft overflow-hidden border border-neutral-100 animate-pulse">
            {/* Image Skeleton */}
            <div className="relative aspect-[3/4] bg-neutral-200 w-full" />

            {/* Content Skeleton */}
            <div className="flex flex-col flex-grow p-4 space-y-3">
                {/* Category */}
                <div className="h-3 bg-neutral-200 rounded w-1/3" />

                {/* Title */}
                <div className="h-4 bg-neutral-200 rounded w-3/4" />

                {/* Price */}
                <div className="mt-auto pt-2 flex items-center justify-between">
                    <div className="h-5 bg-neutral-200 rounded w-1/2" />
                </div>

                {/* Mobile Button Skeleton */}
                <div className="mt-2 h-9 bg-neutral-200 rounded w-full lg:hidden" />
            </div>
        </div>
    );
};

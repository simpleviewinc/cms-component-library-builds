import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type AlbumCountProps = {
    /**
     * The number of photos/albums to display
     */
    albumCount?: number;
    /**
     * The visual representation of the album count (Sticker, div with icon, etc.)
     */
    children: (count: number) => React.ReactNode;
    /**
     * Optional ID for the sr-only label (useful for aria-labelledby)
     */
    labelId?: string;
} & Omit<SVComponentWithRef<'p'>, 'children'>;
/**
 * A component that renders album count with proper accessibility.
 * Handles the conditional rendering and screen reader text automatically.
 * This component needs a child to visually render anything.
 */
declare const AlbumCount: ({ albumCount, children, labelId, ref, ...rest }: AlbumCountProps) => React.JSX.Element | null;
export default AlbumCount;

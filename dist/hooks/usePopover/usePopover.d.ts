import React, { HTMLAttributes } from 'react';
export type PopoverPlacementRelative = {
    anchor: 'relative';
    position?: 'top' | 'bottom' | 'left' | 'right';
    alignment?: 'start' | 'center' | 'end';
};
export type PopoverPlacementViewport = {
    anchor: 'viewport';
    block?: 'start' | 'center' | 'end' | 'relative';
    inline?: 'start' | 'center' | 'end';
};
export type PopoverPlacement = NonNullable<PopoverPlacementRelative | PopoverPlacementViewport> & {
    breakpoint?: number;
    gap?: number;
};
export type PopoverArgs = {
    placement?: PopoverPlacement | PopoverPlacement[];
    dismiss?: 'manual' | 'auto';
};
export default function usePopover<K, T>({ placement, dismiss, }?: PopoverArgs): [
    HTMLAttributes<K>,
    HTMLAttributes<T>,
    React.FC,
    string
];

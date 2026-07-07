import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
export type FilterOverlayProps = {
    /**
     * A variable to track if the Filter Overlay is open.
     */
    isOpen: boolean;
    /**
     *  A function that changes the state of isOpen based on a user event, like a click.
     */
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
} & SVComponentWithChildrenAndRef<'dialog'>;
/**
 * Filter Overlay is a modal intended to display inputs to be able to filter a set of LEOdata.
 */
declare const FilterOverlay: ({ isOpen, setIsOpen, className, children, ref, ...args }: FilterOverlayProps) => React.JSX.Element;
export default FilterOverlay;

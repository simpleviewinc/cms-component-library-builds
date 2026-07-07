import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
export type LightboxProps = {
    /**
     * The open status of the lightbox.
     */
    isOpen: boolean | boolean[];
    /**
     * The state setter of the open status.
     */
    setIsOpen: React.Dispatch<React.SetStateAction<boolean | boolean[]>>;
} & SVComponentWithChildrenAndRef<'dialog'>;
/**
 * Lightbox will display supplied children as a dialog popup that fills the screen. Intended to be used in conjunction with the Lightbox Button as a trigger.
 */
declare const Lightbox: ({ isOpen, setIsOpen, className, children, ref, ...args }: LightboxProps) => React.JSX.Element;
export default Lightbox;

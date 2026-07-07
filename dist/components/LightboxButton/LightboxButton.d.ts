import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
export type LightboxButtonProps = {
    /**
     * A variable to track if the Lightbox is open.
     */
    isOpen: boolean | boolean[];
    /**
     * A function that changes the state of isOpen based on a user event like a click.
     */
    setIsOpen: React.Dispatch<React.SetStateAction<boolean | boolean[]>>;
    /**
     * If using a button component within the Lightbox button, pass the component to avoid dom errors.
     */
    customButton?: React.ReactElement<React.ButtonHTMLAttributes<HTMLButtonElement>>;
    /**
     * An optional aria-label override.
     */
    'aria-label'?: string;
} & SVComponentWithChildrenAndRef<'button'>;
/**
 * Lightbox Button is the button that should be used in conjunction with the Lightbox suite. It is set to handle keyboard accessibility for dialogs.
 */
declare const LightboxButton: ({ isOpen, setIsOpen, customButton, className, children, ref, ...args }: LightboxButtonProps) => React.JSX.Element;
export default LightboxButton;

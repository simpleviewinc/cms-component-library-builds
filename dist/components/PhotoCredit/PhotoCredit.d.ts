import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { IconProps } from '../Icon';
export type PhotoCreditProps = {
    /**
     * The photo credit text.
     */
    title?: string;
    /**
     * Sets the name of the icon as it appears in the Font Awesome library (https://fontawesome.com/icons/)
     */
    icon?: IconProps['def'];
    /**
     * Hides the icon from view.
     */
    hideIcon?: boolean;
    /**
     * The style variant of the photo credit, defaults to `contained`.
     */
    variant?: 'contained' | 'uncontained';
} & SVComponentWithRef;
/**
 * The photo credit component displays the text of the photo credit.
 */
declare const PhotoCredit: ({ title, variant, icon, hideIcon, className, ref, ...args }: PhotoCreditProps) => React.JSX.Element;
export default PhotoCredit;

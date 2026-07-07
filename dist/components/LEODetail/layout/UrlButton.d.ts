import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
import { LinkProps } from '../../Link';
import { IconProps } from '../../Icon';
export type UrlButtonProps = {
    /**
     * The URL for the link.
     */
    url: string;
    /**
     * The URL for the link.
     */
    variant?: LinkProps['variant'];
    /**
     * The link's text.
     */
    text?: string;
    /**
     * The link's starting icon.
     */
    startIcon?: IconProps | null;
    /**
     * A control to use the ending icon. Must be true to be able to use `endIcon`.
     */
    useEndIcon?: boolean;
    /**
     * The link's ending icon. Only active if `useEndIcon` is true.
     */
    endIcon?: IconProps;
} & SVComponentWithRef<'a'>;
declare const UrlButton: ({ url, variant, text, startIcon, useEndIcon, endIcon, className, ref, ...otherProps }: UrlButtonProps) => React.JSX.Element;
export default UrlButton;

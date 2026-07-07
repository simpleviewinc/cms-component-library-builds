import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { LinkAsset } from '../Link';
import { ImageProps } from '../Image';
export type NavLogoProps = {
    /**
     * Defaults to `/`, where to link when logo is clicked
     */
    link?: LinkAsset;
    /**
     * Defaults to "Go to homepage", the label for the logo image link
     */
    label?: string;
    /**
     * Sets the logo image, accepts either `ImageProps` or a React node for an SVG image
     */
    asset: ImageProps | React.ReactNode;
} & SVComponentWithRef<'a'>;
declare const NavLogo: React.FC<NavLogoProps>;
export default NavLogo;

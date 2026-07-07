import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
import type { SocialIconProps } from '../../SocialIcon/SocialIcon';
export type SocialsProps = {
    /**
     * Array of social media links
     */
    socials: {
        name: SocialIconProps['socialName'];
        url: string;
    }[];
} & SVComponentWithRef;
declare const Socials: ({ socials, className, ref, ...otherProps }: SocialsProps) => React.JSX.Element;
export default Socials;

import React from 'react';
import { HeadingType, SVComponentWithRef, ImageType } from '../../types/shared';
export type NavigationCalloutProps = {
    /**
     * Optional heading for the callout
     */
    heading?: HeadingType;
    /**
     * Title for the callout
     */
    title: string;
    /**
     * Image component for the callout
     */
    image: ImageType;
    /**
     * Button label for the callout
     */
    buttonLabel?: string;
    /**
     * Button URL for the callout
     */
    buttonUrl?: string;
    /**
     * Icon for the callout
     */
    icon: React.ReactNode;
} & SVComponentWithRef<'article'>;
/**
 * This component is used to display a callout with an image and text. It is intended for use with the `Navigation` component.
 */
declare const NavigationCallout: ({ className, heading, title, image, buttonLabel, buttonUrl, icon, ref, ...args }: NavigationCalloutProps) => React.JSX.Element;
export default NavigationCallout;

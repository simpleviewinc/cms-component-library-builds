import React from 'react';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { LinkAsset } from '../Link';
export type IntroProps = {
    title: string;
    body?: string;
    ctaText?: string;
    ctaLink?: LinkAsset;
    heading?: HeadingType;
} & SVComponentWithRef;
declare const Intro: ({ title, body, ctaText, ctaLink, heading, className, ref, ...otherProps }: IntroProps) => React.JSX.Element;
export default Intro;

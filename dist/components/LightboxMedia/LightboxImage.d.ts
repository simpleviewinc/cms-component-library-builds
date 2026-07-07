import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { ImageProps } from '../Image';
import { PhotoCreditProps } from '../PhotoCredit';
export type LightboxImageProps = {
    /**
     * Sets the caption below the image.
     */
    caption?: string;
    /**
     * Sets the photo credit.
     */
    credit?: string;
} & ImageProps & PhotoCreditProps & SVComponentWithRef;
/**
 * The image component used in the lightbox suite and is used in the Lightbox Media component.
 */
declare const LightboxImage: ({ credit, caption, className, ref, ...args }: LightboxImageProps) => React.JSX.Element;
export default LightboxImage;

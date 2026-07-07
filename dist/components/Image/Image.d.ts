import React, { ImgHTMLAttributes } from 'react';
import { ImageType, SVComponentWithRef } from '../../types/shared';
export type ImageProps = ImageType & SVComponentWithRef<'picture'> & ImgHTMLAttributes<HTMLImageElement>;
/**
 * The Image component outputs a responsive `<picture>` tag with image sources for each provided breakpoint
 */
declare const Image: ({ id, sources, defaultSource, altText, className, loading, dimensions, ref, ...props }: ImageProps) => React.JSX.Element;
export default Image;

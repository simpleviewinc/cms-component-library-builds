import React from 'react';
import { SVComponentWithRef, HeadingType, ImageType } from '../../../types/shared';
export type HighlightCardSlideProps = {
    /**
     * Sets the slide title.
     */
    title: string;
    /**
     * Sets the slide description.
     */
    description?: string;
    /**
     * The date to render for events.
     */
    date?: string;
    /**
     * The image to render (MediaType format with sources)
     */
    image: ImageType;
    /**
     * Tuple to set the aspect ratio for CSS, `[width, height]`
     */
    aspectRatio?: [number, number];
    /**
     * Sets the button text of the slide.
     */
    buttonText?: string;
    /**
     * Sets the url of the image, title, and button.
     */
    url?: string;
    /**
     * Determines the heading tag in the card's content section.
     */
    heading?: HeadingType;
} & SVComponentWithRef<'article'>;
/**
 * The Highlight Card Slide component displays data as an image followed by text content. If a link is passed in, the entire card is clickable. Intended to be used in the `HighlightCards` component.
 */
declare const HighlightCardSlide: ({ title, description, date, image, aspectRatio, buttonText, url, heading, className, style, ref, ...otherProps }: HighlightCardSlideProps) => React.JSX.Element;
export default HighlightCardSlide;

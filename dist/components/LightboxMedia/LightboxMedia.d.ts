import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { LightboxSliderProps } from '../LightboxSlider';
import { LightboxVideoProps } from '../LightboxVideo';
import { LightboxImageProps } from './LightboxImage';
export type LightboxMediaSlider = {
    kind: 'slider';
} & LightboxSliderProps;
export type LightboxMediaVideo = {
    kind: 'video';
} & LightboxVideoProps;
export type LightboxMediaImage = {
    kind: 'image';
} & LightboxImageProps;
export type LightboxMediaContent = LightboxMediaSlider | LightboxMediaVideo | LightboxMediaImage | React.ReactElement;
export type LightboxMediaProps = {
    /**
     * The media object to display.
     */
    media: LightboxMediaContent;
    /**
     * A variable to track if the Lightbox is open.
     */
    isOpen: boolean | boolean[];
    /**
     * A function that changes the state of isOpen based on a user event like a click..
     */
    setIsOpen: React.Dispatch<React.SetStateAction<boolean | boolean[]>>;
} & SVComponentWithRef;
/**
 * The primary component for rendering media in lightboxes. This component can render a single video or image, or a slider depending on the data passed. Should be used in conjunction with the Lightbox Button as a trigger.
 */
declare const LightboxMedia: ({ media, isOpen, setIsOpen, className, ref, ...args }: LightboxMediaProps) => React.JSX.Element;
export default LightboxMedia;

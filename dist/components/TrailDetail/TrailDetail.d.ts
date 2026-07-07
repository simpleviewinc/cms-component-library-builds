import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import type { TrailImageProps } from './layout/TrailImage';
import type { TrailMapProps } from './layout/TrailMap';
import type { TrailAccordionProps } from './layout/TrailAccordion';
import type { TrailTextDetailsProps } from './layout/TrailTextDetails';
import type { TrailCtaProps } from './layout/TrailCta';
export type TrailDetailProps = {
    /**
     * Hide the accordion component.
     */
    hideAccordion?: boolean;
    /**
     * A React element to override the existing detail text.
     */
    detailTextOverride?: React.ReactNode;
} & SVComponentWithRef & TrailCtaProps & TrailAccordionProps & TrailImageProps & TrailMapProps & TrailTextDetailsProps;
/**
 * The detail layout for the Trail slides.
 */
declare const TrailDetail: ({ difficulty, title, category, duration, distance, ascent, startDate, endDate, address, link, latitude, longitude, asset, id, description, region, distanceMeasure, ascentMeasure, dateFormat, assetFormat, imageExpandButtonIcon, imageExpandButtonText, sliderMedia, hideAccordion, accordionTabs, defaultOpenAccordionTab, shareButtonProps, useMapPlaceholder, hideMapExpandButton, mapPlaceholderProps, mapExpandButtonIcon, mapExpandButtonText, mapProps, detailTextOverride, className, ref, ...otherProps }: TrailDetailProps) => React.JSX.Element;
export default TrailDetail;

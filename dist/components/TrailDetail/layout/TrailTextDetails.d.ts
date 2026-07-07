import React from 'react';
import { SVComponentWithRef, TermType } from '../../../types/shared';
import { DifficultyStickerProps } from '../../DifficultySticker';
import type { LinkAsset } from '../../Link';
export type TrailTextDetailsProps = {
    /**
     * Sets the title.
     */
    title: string;
    /**
     * Sets the difficulty sticker.
     */
    difficulty?: DifficultyStickerProps['level'];
    /**
     * Sets the category to show below the title.
     */
    category?: TermType;
    /**
     * Sets the duration in hours.
     */
    duration?: string;
    /**
     * Sets the distance (default measure is miles).
     */
    distance?: string;
    /**
     * Sets the ascent (default measure is feet).
     */
    ascent?: string;
    /**
     * Start date for the 'best time of year to visit'.
     */
    startDate?: string;
    /**
     * End date for the 'best time of year to visit'.
     */
    endDate?: string;
    /**
     * Address for the trail.
     */
    address?: string;
    /**
     * Link object for trail's 'Visit website' button.
     */
    link?: LinkAsset;
    /**
     * Sets the region to show below the title.
     */
    region?: string;
    /**
     * Sets the measurement type of the distance (default measure is miles).
     */
    distanceMeasure?: string;
    /**
     * Sets the measurement type of the ascent (default measure is feet).
     */
    ascentMeasure?: string;
    /**
     * Sets the format of the dates for best time of year.
     */
    dateFormat?: string;
} & SVComponentWithRef;
declare const TrailTextDetails: ({ difficulty, title, category, duration, distance, ascent, startDate, endDate, address, link, region, distanceMeasure, ascentMeasure, dateFormat, className, ref, ...otherProps }: TrailTextDetailsProps) => React.JSX.Element;
export default TrailTextDetails;

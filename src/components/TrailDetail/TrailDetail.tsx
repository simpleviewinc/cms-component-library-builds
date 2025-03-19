import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import type { TrailCollectionType } from '../../types/collections/TrailCollectionType';
import type { TrailImageProps } from './layout/TrailImage';
import type { TrailMapProps } from './layout/TrailMap';
import type { TrailAccordionProps } from './layout/TrailAccordion';
import type { TrailTextDetailsProps } from './layout/TrailTextDetails';
import type { TrailCtaProps } from './layout/TrailCta';
import TrailImage from './layout/TrailImage';
import TrailMap from './layout/TrailMap';
import TrailAccordion from './layout/TrailAccordion';
import TrailCta from './layout/TrailCta';
import TrailTextDetails from './layout/TrailTextDetails';
import styles from './TrailDetail.module.css';

export type TrailData = {
	/**
	 * Sets the trail slide data.
	 */
	data: TrailCollectionType;
};

export type TrailDetailProps = {
	/**
	 * Hide the accordion component.
	 */
	hideAccordion?: boolean;
	/**
	 * A React element to override the existing detail text.
	 */
	detailTextOverride?: React.ReactNode;
} & SVComponent &
	TrailData &
	TrailCtaProps &
	TrailAccordionProps &
	TrailImageProps &
	TrailMapProps &
	TrailTextDetailsProps &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The detail layout for the Trail slides.
 */

const TrailDetail = forwardRef<HTMLDivElement, TrailDetailProps>(
	function TrailDetail(
		{
			data,
      region,
      distanceMeasure = 'miles',
			ascentMeasure = 'ft',
			dateFormat,
			assetFormat,
			imageExpandButtonIcon,
			imageExpandButtonText,
      sliderMedia,
			hideAccordion = false,
      accordionTabs,
      defaultOpenAccordionTab = 'overview',
			shareButtonProps,
      useMapPlaceholder,
			hideMapExpandButton,
			mapPlaceholderProps,
			mapExpandButtonIcon,
			mapExpandButtonText,
			mapProps,
			detailTextOverride,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['trail-detail', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Trail Detail'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					<div className={styles['content-wrapper']}>
						{detailTextOverride || (
							<TrailTextDetails
								data={data}
								dateFormat={dateFormat}
								distanceMeasure={distanceMeasure}
								ascentMeasure={ascentMeasure}
								region={region}
							/>
						)}
					</div>
					{hideAccordion === false && (
						<div className={styles['accordion-wrapper']}>
							<TrailAccordion
								data={data}
								accordionTabs={accordionTabs}
								defaultOpenAccordionTab={
									defaultOpenAccordionTab
								}
							/>
						</div>
					)}
					<div className={styles['image-wrapper']}>
						{data.asset && (
							<TrailImage
								data={data}
								sliderMedia={sliderMedia}
								assetFormat={assetFormat}
								imageExpandButtonIcon={
									imageExpandButtonIcon
								}
								imageExpandButtonText={
									imageExpandButtonText
								}
							/>
						)}
					</div>
					<div className={styles['cta-wrapper']}>
						<TrailCta
							data={data}
							shareButtonProps={shareButtonProps}
						/>
					</div>
					<div className={styles['map-wrapper']}>
						<TrailMap
							data={data}
							useMapPlaceholder={useMapPlaceholder}
							hideMapExpandButton={hideMapExpandButton}
							mapPlaceholderProps={mapPlaceholderProps}
							mapProps={mapProps}
							mapExpandButtonIcon={mapExpandButtonIcon}
							mapExpandButtonText={mapExpandButtonText}
						/>
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default TrailDetail;

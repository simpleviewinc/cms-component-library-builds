import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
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

export type TrailDetailProps = {
	/**
	 * Hide the accordion component.
	 */
	hideAccordion?: boolean;
	/**
	 * A React element to override the existing detail text.
	 */
	detailTextOverride?: React.ReactNode;
} & SVComponentWithRef &
	TrailCtaProps &
	TrailAccordionProps &
	TrailImageProps &
	TrailMapProps &
	TrailTextDetailsProps;

/**
 * The detail layout for the Trail slides.
 */

const TrailDetail = ({
	difficulty,
	title,
	category,
	duration,
	distance,
	ascent,
	startDate,
	endDate,
	address,
	link,
	latitude,
	longitude,
	asset,
	id,
	description,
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
	ref,
	...otherProps
}: TrailDetailProps) => {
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
							difficulty={difficulty}
							title={title}
							category={category}
							duration={duration}
							distance={distance}
							ascent={ascent}
							startDate={startDate}
							endDate={endDate}
							address={address}
							link={link}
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
							description={description}
							accordionTabs={accordionTabs}
							defaultOpenAccordionTab={
								defaultOpenAccordionTab
							}
						/>
					</div>
				)}
				<div className={styles['image-wrapper']}>
					{asset && (
						<TrailImage
							asset={asset}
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
						id={id}
						shareButtonProps={shareButtonProps}
					/>
				</div>
				<div className={styles['map-wrapper']}>
					<TrailMap
						latitude={latitude}
						longitude={longitude}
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
};
export default TrailDetail;

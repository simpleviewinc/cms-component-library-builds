import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import type { TrailCollectionType } from '../../types/collections/TrailCollectionType';
import type { ShareButtonProps } from '../ShareButton';
import type { TrailImageProps } from './layout/TrailImage';
import type { TrailMapProps } from './layout/TrailMap';
import type { TrailAccordionProps } from './layout/TrailAccordion';
import type { TrailTextDetailsProps } from './layout/TrailTextDetails';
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

export type TrailDetailProps =
	SVComponentWithChildren &
	TrailData &
	TrailAccordionProps &
	TrailImageProps &
	TrailMapProps &
	TrailTextDetailsProps &
	ShareButtonProps &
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
      sliderMedia,
      popoverArgs,
      accordionTabs,
      defaultOpenAccordionTab = 'overview',
      buttonText: shareButtonText,
      buttonIcon: shareButtonIcon,
      useMapPlaceholder,
			showMapExpandButton,
      children,
			className = '',
      style,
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
					style={
						{
							'--leo-header-asset-aspect-ratio': `${assetFormat?.defaultSize.aspect}`,
							...style,
						} as React.CSSProperties
					}
					{...otherProps}
				>
					<div className={styles['cta-wrapper']}>
						<TrailCta
							data={data}
							popoverArgs={popoverArgs}
							buttonIcon={shareButtonIcon}
							buttonText={shareButtonText}
						/>
					</div>
					<div className={styles['content-wrapper']}>
						{children || (
							<TrailTextDetails
								data={data}
								dateFormat={dateFormat}
								distanceMeasure={distanceMeasure}
								ascentMeasure={ascentMeasure}
								region={region}
							/>
						)}
					</div>
					<div className={styles['accordion-wrapper']}>
						<TrailAccordion
							data={data}
							accordionTabs={accordionTabs}
							defaultOpenAccordionTab={
								defaultOpenAccordionTab
							}
						/>
					</div>
					<div className={styles['image-wrapper']}>
						{data.asset && (
							<TrailImage
								data={data}
								sliderMedia={sliderMedia}
								assetFormat={assetFormat}
							/>
						)}
					</div>
					<div className={styles['map-wrapper']}>
						<TrailMap
							data={data}
							useMapPlaceholder={useMapPlaceholder}
							showMapExpandButton={showMapExpandButton}
						/>
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default TrailDetail;

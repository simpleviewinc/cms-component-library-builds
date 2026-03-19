import React from 'react';
import {
	faChevronRight,
	faGlobe,
	faLocationDot,
} from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponentWithRef, TermType } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Icon from '../../Icon';
import Link from '../../Link';
import DifficultySticker, {
	DifficultyStickerProps,
	DifficultyLevel,
} from '../../DifficultySticker';
import DateComponent from '../../Date';
import type { LinkAsset } from '../../Link';
import styles from '../TrailDetail.module.css';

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

const TrailTextDetails = ({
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
	region,
	distanceMeasure,
	ascentMeasure,
	dateFormat,
	className = '',
	ref,
	...otherProps
}: TrailTextDetailsProps) => {
	const classes = getClasses({
		classes: ['trail-text-details', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const sanitizedDifficulty =
		difficulty &&
		(Object.keys(DifficultyLevel).includes(difficulty.toLowerCase())
			? (difficulty.toLowerCase() as DifficultyStickerProps['level'])
			: null);

	return (
		<ErrorBoundary name='Trail Text Details'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<div className={styles['content-header']}>
					{!!sanitizedDifficulty && (
						<DifficultySticker
							level={sanitizedDifficulty}
						/>
					)}
					{title && (
						<Text
							className={styles.title}
							variant='displayXs'
							weight='bold'
							as='h1'
						>
							{title}
						</Text>
					)}
					{region && (
						<Text
							className={styles.cat}
							variant='textSm'
							weight='medium'
						>
							{region}
						</Text>
					)}
					{category && (
						<Text
							className={styles.cat}
							variant='textSm'
							weight='medium'
						>
							{category.title}
						</Text>
					)}
				</div>
				<div className={styles.info}>
					<div className={styles['info-unit']}>
						{distance && (
							<Text
								as='div'
								className={styles['info-text']}
								variant='textSm'
								weight='bold'
							>
								<span className={styles['info-title']}>
									Distance:{' '}
								</span>
								{`${distance} ${distanceMeasure}`}
							</Text>
						)}
						{duration && (
							<Text
								as='div'
								className={styles['info-text']}
								variant='textSm'
								weight='medium'
							>
								<span className={styles['info-title']}>
									Duration:{' '}
								</span>
								{`${duration} ${
									duration === '1' ? 'hour' : 'hours'
								}`}
							</Text>
						)}
						{ascent && (
							<Text
								as='div'
								className={styles['info-text']}
								variant='textSm'
								weight='medium'
							>
								<span className={styles['info-title']}>
									Ascent:{' '}
								</span>
								{`${ascent} ${ascentMeasure}`}
							</Text>
						)}
					</div>
					<div className={styles['info-about']}>
						{(startDate || endDate) && (
							<Text
								as='div'
								className={styles['info-text']}
								variant='textSm'
								weight='medium'
							>
								<span className={styles['info-title']}>
									Best time of year to visit:{' '}
								</span>
								{startDate && (
									<DateComponent
										format={dateFormat}
										date={startDate}
									/>
								)}
								{`${startDate && endDate && ' - '}`}
								{endDate && (
									<DateComponent
										format={dateFormat}
										date={endDate}
									/>
								)}
							</Text>
						)}
						{address && (
							<Text
								as='div'
								className={styles['info-address']}
								variant='textSm'
								weight='medium'
							>
								<Icon
									def={faLocationDot}
									iconSize='md'
								/>
								<a
									className={styles['contact-link']}
									href={`//maps.google.com/maps/?daddr=${address}`}
								>
									{address}
								</a>
							</Text>
						)}
						{link?.url && (
							<Link
								className={styles.url}
								to={{
									url: link.url,
								}}
								variant='link'
							>
								<Icon
									def={faGlobe}
									iconSize='md'
								/>
								Visit Website
								<Icon
									def={faChevronRight}
									iconSize='md'
								/>
							</Link>
						)}
					</div>
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default TrailTextDetails;

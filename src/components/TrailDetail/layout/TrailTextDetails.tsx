import React, { forwardRef } from 'react';
import {
	faChevronRight,
	faGlobe,
	faLocationDot,
} from '@fortawesome/pro-regular-svg-icons';
import type { TrailData } from '../TrailDetail';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Icon from '../../Icon';
import Link from '../../Link';
import DifficultySticker, {
	DifficultyStickerProps,
	DifficultyLevel,
} from '../../DifficultySticker';
import DateComponent from '../../Date';
import styles from '../TrailDetail.module.css';

export type TrailTextDetailsProps = {
	/**
	 * Sets the region to show in the text below the title;
	 */
	region?: string;
	/**
	 * Sets the measurement type of the distance;
	 */
	distanceMeasure?: string;
	/**
	 * Sets the measurement type of the ascent;
	 */
	ascentMeasure?: string;
	/**
	 * Sets the format of the dates for best time of year;
	 */
	dateFormat?: string;
} & SVComponent &
	TrailData &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const TrailTextDetails = forwardRef<
	HTMLDivElement,
	TrailTextDetailsProps
>(function TrailTextDetails(
	{
		data,
		region,
		distanceMeasure,
		ascentMeasure,
		dateFormat,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: ['trail-text-details', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const difficulty =
		data.difficulty &&
		(Object.keys(DifficultyLevel).includes(
			data.difficulty.toLowerCase(),
		)
			? (data.difficulty.toLowerCase() as DifficultyStickerProps['level'])
			: null);

	return (
		<ErrorBoundary name='Trail Text Details'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<div className={styles['content-header']}>
					{!!difficulty && (
						<DifficultySticker level={difficulty} />
					)}
					{data.title && (
						<Text
							className={styles.title}
							variant='displayXs'
							weight='bold'
							as='h1'
						>
							{data.title}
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
					{data.category && (
						<Text
							className={styles.cat}
							variant='textSm'
							weight='medium'
						>
							{data.category.tag}
						</Text>
					)}
				</div>
				<div className={styles.info}>
					<div className={styles['info-unit']}>
						{data.distance && (
							<Text
								as='div'
								className={styles['info-text']}
								variant='textSm'
								weight='bold'
							>
								<span className={styles['info-title']}>
									Distance:{' '}
								</span>
								{`${data.distance} ${distanceMeasure}`}
							</Text>
						)}
						{data.duration && (
							<Text
								as='div'
								className={styles['info-text']}
								variant='textSm'
								weight='medium'
							>
								<span className={styles['info-title']}>
									Duration:{' '}
								</span>
								{`${data.duration} ${
									data.duration === '1'
										? 'hour'
										: 'hours'
								}`}
							</Text>
						)}
						{data.ascent && (
							<Text
								as='div'
								className={styles['info-text']}
								variant='textSm'
								weight='medium'
							>
								<span className={styles['info-title']}>
									Ascent:{' '}
								</span>
								{`${data.ascent} ${ascentMeasure}`}
							</Text>
						)}
					</div>
					<div className={styles['info-about']}>
						{(data.start_date || data.end_date) && (
							<Text
								as='div'
								className={styles['info-text']}
								variant='textSm'
								weight='medium'
							>
								<span className={styles['info-title']}>
									Best time of year to visit:{' '}
								</span>
								{data.start_date && (
									<DateComponent
										format={dateFormat}
										date={data.start_date}
									/>
								)}
								{`${
									data.start_date &&
									data.end_date &&
									' - '
								}`}
								{data.end_date && (
									<DateComponent
										format={dateFormat}
										date={data.end_date}
									/>
								)}
							</Text>
						)}
						{data.address && (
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
									href={`//maps.google.com/maps/?daddr=${data.address}`}
								>
									{data.address}
								</a>
							</Text>
						)}
						{data.link?.url && (
							<Link
								className={styles.url}
								to={{
									url: data.link.url,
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
});

export default TrailTextDetails;

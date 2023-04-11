import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
// eslint-disable-next-line import/no-named-default
import { default as SVDate } from '../../Date';
import DateRange from '../../DateRange';
import styles from '../Postcard.module.css';
import { PostcardVariants, aspectRatios } from '../Postcard.types';

export type EventPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	variant: keyof typeof PostcardVariants;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const EventPostcard = forwardRef<HTMLElement, EventPostcardProps>(
	function EventPostcard(
		{ data, heading = 2, className = '', variant, ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['postcard-event', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.venue || !!data.startDate || !!data.endDate;

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				{!!data.isDTN && (
					<Text
						as='span'
						variant='slideSponsored'
						className={styles.sponsored}
					>
						Sponsored
					</Text>
				)}
				<div className={styles['postcard-inner']}>
					<div className={styles.details}>
						<Text
							className={styles['postcard-title']}
							as={`h${heading}`}
							variant='slideTitle'
						>
							<WrapLink link={data.link}>
								{data.title}
							</WrapLink>
						</Text>
						{hasDetailList && (
							<>
								{!!data.venue && (
									<Text variant='slideMeta'>
										{data.venue.title}
									</Text>
								)}
								{(!!data.startDate ||
									!!data.endDate) && (
									<Text variant='slideMeta'>
										<DateRange
											startDate={
												data.startDate
													? new Date(
															data.startDate,
													  )
													: undefined
											}
											endDate={
												data.endDate
													? new Date(
															data.endDate,
													  )
													: undefined
											}
										/>
									</Text>
								)}
							</>
						)}
					</div>

					<div className={styles['event-img-cont']}>
						{!!data.nextDate && (
							<SVDate
								className={styles['date-box']}
								variant='sticker'
								date={new Date(data.nextDate)}
							/>
						)}
						<SlideMedia
							asset={{
								defaultSource: {
									imageUrl: data.asset.thumbnail,
								},
							}}
							type={data.asset.type}
							link={data.link}
							hasTripBuilder={data.hasTripBuilder}
							aspectRatio={aspectRatios[variant]}
						/>
					</div>
				</div>
			</article>
		);
	},
);

export default EventPostcard;

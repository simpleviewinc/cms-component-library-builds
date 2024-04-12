import React, { forwardRef } from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import DateRange from '../../DateRange';
import styles from '../ImageTidbit.module.css';
import { WrapLink } from '../../Link';

const EventImageTidbit = forwardRef<HTMLElement, ImageTidbitLayoutTemplateProps>(
	function EventsImageTidbit(
		{
			data,
			heading = 2,
			sizeVariant,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['event', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ImageTidbitLayoutTemplate
				className={classes}
				data={data}
				heading={heading}
				sizeVariant={sizeVariant}
				ref={ref}
				{...otherProps}
			>
				{data.venue?.title && (
					<WrapLink
						className={`${styles['meta-text']} ${styles['venue-wrapper']}`}
						link={
							data.venue?.url ? (
								{
									url: data.venue.url,
									target: '_blank',
								}
							) : undefined
						}
					>
						<p className={`${styles['meta-text']} ${styles.venue}`}>{data.venue.title}</p>
					</WrapLink>
				)}
				{(data.startDate || data.endDate) && (
					<div className={`${styles['meta-text']} ${styles['date-range']}`}>
						<DateRange
							startDate={
								data.startDate
									? new Date(data.startDate)
									: undefined
							}
							endDate={
								data.endDate
									? new Date(data.endDate)
									: undefined
							}
						/>
					</div>
				)}
			</ImageTidbitLayoutTemplate>
		);
	},
);

export default EventImageTidbit;

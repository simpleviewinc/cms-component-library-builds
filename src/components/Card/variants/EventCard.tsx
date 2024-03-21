import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import DateRange from '../../DateRange';
import { WrapLink } from '../../Link';
import styles from '../Card.module.css';

const EventCard = forwardRef<HTMLElement, CardLayoutTemplateProps>(
	function EventCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['card-event', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.venue || !!data.startDate || !!data.endDate;

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				stickerType={data.nextDate ? 'mini-date' : 'none'}
				{...otherProps}
				className={classes}
			>
				{hasDetailList && (
					<>
						{!!data.venue && (
							<WrapLink
								className={styles['venue-wrapper']}
								link={
									data.venue.url
										? { url: data.venue.url }
										: undefined
								}
							>
								<Text
									className={styles.venue}
									variant='textSm'
									weight='medium'
								>
									{data.venue.title}
								</Text>
							</WrapLink>
						)}
						{(!!data.startDate || !!data.endDate) && (
							<Text
								className={styles['date-range']}
								variant='textSm'
								weight='medium'
							>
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
							</Text>
						)}
					</>
				)}
			</CardLayoutTemplate>
		);
	},
);

export default EventCard;

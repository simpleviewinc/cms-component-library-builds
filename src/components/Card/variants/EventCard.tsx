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
		const category = (() => {
			if (data.primary_cat) return data.primary_cat;
			if (data.cat) return data.cat;
			if (data.cats?.length) return data.cats[0];
			if (data.subcats?.length) return data.subcats[0];
			return null;
		})();

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				stickerType={data.nextDate ? 'mini-date' : 'none'}
				{...otherProps}
				className={classes}
			>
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
							variant='textXs'
							weight='medium'
						>
							{data.venue.title}
						</Text>
					</WrapLink>
				)}

				{!!category && (
					<Text
						className={styles.cat}
						variant='textXs'
						weight='medium'
					>
						{category.title}
					</Text>
				)}
			</CardLayoutTemplate>
		);
	},
);

export default EventCard;

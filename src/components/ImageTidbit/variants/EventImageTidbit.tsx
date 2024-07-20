import React, { forwardRef } from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import DateRange from '../../DateRange';
import { WrapLink } from '../../Link';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';

const EventImageTidbit = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function EventsImageTidbit(
	{ data, heading = 2, className = '', ...otherProps },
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
			ref={ref}
			{...otherProps}
		>
			{!!data.venue?.title && (
				<WrapLink
					className={`${styles['meta-text']} ${styles['venue-wrapper']}`}
					link={
						data.venue?.url
							? {
									url: data.venue.url,
									target: '_blank',
							  }
							: undefined
					}
				>
					<Text
						className={`${styles['meta-text']} ${styles.venue}`}
						variant='textSm'
						weight='medium'
					>
						{data.venue.title}
					</Text>
				</WrapLink>
			)}

			{!!data.cat?.title && (
				<Text
					className={`${styles['meta-text']} ${styles.cat}`}
					variant='textSm'
					weight='medium'
				>
					{data.cat.title}
				</Text>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default EventImageTidbit;

import React, { forwardRef } from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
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
	const category = (() => {
		if (data.primary_cat) return data.primary_cat;
		if (data.cat) return data.cat;
		if (data.cats?.length) return data.cats[0];
		if (data.subcats?.length) return data.subcats[0];
		return null;
	})();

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

			{!!category && (
				<Text
					className={`${styles['meta-text']} ${styles.cat}`}
					variant='textSm'
					weight='medium'
				>
					{category.title}
				</Text>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default EventImageTidbit;

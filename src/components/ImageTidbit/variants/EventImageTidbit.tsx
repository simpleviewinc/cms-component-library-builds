import React from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import { WrapLink } from '../../Link';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface EventImageTidbitProps
	extends ImageTidbitLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'category' | 'venue' | 'nextDate'
		> {}

const EventImageTidbit = ({
	heading = 2,
	className = '',
	favoritesKey = 'event',
	category,
	venue,
	nextDate,
	ref,
	...otherProps
}: EventImageTidbitProps) => {
	const classes = getClasses({
		classes: ['event', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ImageTidbitLayoutTemplate
			className={classes}
			heading={heading}
			ref={ref}
			nextDate={nextDate}
			favoritesKey={favoritesKey}
			{...otherProps}
		>
			{venue && (
				<WrapLink
					className={`${styles['meta-text']} ${styles['venue-wrapper']}`}
					link={
						venue.url
							? {
									url: venue.url,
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
						{venue.title}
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
};

export default EventImageTidbit;

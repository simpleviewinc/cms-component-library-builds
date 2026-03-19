import React from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Icon from '../../Icon';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from './TourPostcard.module.css';

export interface TourPostcardProps
	extends PostcardLayoutProps,
		Pick<
			SVSharedCollectionTypeBase,
			'category' | 'region' | 'duration'
		> {}

const TourPostcard = ({
	heading = 2,
	className = '',
	favoritesKey = 'listing',
	category,
	region,
	duration,
	ref,
	...otherProps
}: TourPostcardProps) => {
	const classes = getClasses({
		classes: [
			'tour',
			'postcard-tour',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			heading={heading}
			favoritesKey={favoritesKey}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{category && (
					<Text
						variant='textSm'
						weight='medium'
						className={styles.subcat}
					>
						{category.title}
					</Text>
				)}
				{region && (
					<Text
						variant='textSm'
						weight='medium'
						className={styles.region}
					>
						{region.title}
					</Text>
				)}
				{duration && (
					<Text
						className={styles['time-range']}
						variant='textSm'
						weight='medium'
						as='div'
					>
						<Icon
							def={faClock}
							iconSize='sm'
						/>
						<span>{duration}</span>
					</Text>
				)}
			</div>
		</PostcardLayout>
	);
};

export default TourPostcard;

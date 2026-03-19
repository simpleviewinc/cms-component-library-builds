import React from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import Icon from '../../Icon';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from '../LEOSlide.module.css';

type TourSlideProps = LEOSlideLayoutProps &
	Pick<
		SVSharedCollectionTypeBase,
		'region' | 'category' | 'duration'
	>;

const TourSlide = ({
	region,
	category,
	duration,
	className = '',
	...otherProps
}: TourSlideProps) => {
	const classes = getClasses({
		classes: [
			'leo-slide-tour',
			'tour',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<LEOSlideLayout
			favoritesKey='tour'
			{...otherProps}
			className={classes}
		>
			{region && (
				<Text
					className={styles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{region.title}
				</Text>
			)}
			{category && (
				<Text
					className={styles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{category.title}
				</Text>
			)}
			{duration && (
				<div className={styles['meta-wrapper']}>
					<Icon
						def={faClock}
						iconSize='sm'
						widthType='fixed'
					/>
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{duration}
					</Text>
				</div>
			)}
		</LEOSlideLayout>
	);
};

export default TourSlide;

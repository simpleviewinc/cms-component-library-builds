import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import Icon from '../../Icon';

import styles from '../LEOSlide.module.css';
import tourStyles from './TourSlide.module.css';

const TourSlide = forwardRef<HTMLDivElement, LEOSlideLayoutProps>(
	function TourSlide(
		{
			data,
			heading,
			imageAspectRatio,
			className = '',
			...otherProps
		},
		ref,
	) {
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
				ref={ref}
				data={data}
				imageAspectRatio={imageAspectRatio}
				heading={heading}
				{...otherProps}
				className={classes}
			>
				{!!data.region?.title && (
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{data.region?.title}
					</Text>
				)}
				{!!data.primary_cat?.title && (
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{data.primary_cat?.title}
					</Text>
				)}
				{!!data.time_range && (
					<Text
						className={`${styles['meta-text']} ${tourStyles['time-range']}`}
						as='p'
						variant='textSm'
						weight='medium'
					>
						<Icon
							appearance='regular'
							iconSize='sm'
							widthType='fixed'
							name='clock'
						/>{' '}
						{data.time_range}
					</Text>
				)}
			</LEOSlideLayout>
		);
	},
);

export default TourSlide;

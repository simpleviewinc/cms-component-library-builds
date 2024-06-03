import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import Icon from '../../Icon';

import styles from '../LEOSlide.module.css';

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
				{!!data.subcats?.length && !!data.subcats[0].title && (
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{data.subcats[0].title}
					</Text>
				)}
				{!!data.time_range && (
					<div className={styles['meta-wrapper']}>
						<Icon
							appearance='regular'
							iconSize='sm'
							widthType='fixed'
							name='clock'
						/>
						<Text
							className={styles['meta-text']}
							as='p'
							variant='textSm'
							weight='medium'
						>
							{data.time_range}
						</Text>
					</div>
				)}
			</LEOSlideLayout>
		);
	},
);

export default TourSlide;

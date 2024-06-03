import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import DifficultySticker from '../../DifficultySticker';
import Icon from '../../Icon';

import styles from '../LEOSlide.module.css';
import trailStyles from './TrailSlide.module.css';

const TrailSlide = forwardRef<HTMLDivElement, LEOSlideLayoutProps>(
	function TrailSlide(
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
				'leo-slide-trail',
				'trail',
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
				stickerContent={
					data.difficulty ? (
						<DifficultySticker level={data.difficulty} />
					) : undefined
				}
			>
				{!!data.region && (
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{data.region.title}
					</Text>
				)}
				{!!data.category && (
					<Text
						className={`${styles['meta-text']} ${trailStyles['hide-on-mobile']}`}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{data.category}
					</Text>
				)}
				{!!data.distance && (
					<div className={styles['meta-wrapper']}>
						<Icon
							appearance='regular'
							iconSize='sm'
							widthType='fixed'
							name='person-hiking'
						/>
						<Text
							className={styles['meta-text']}
							as='p'
							variant='textSm'
							weight='medium'
						>
							{data.distance}
						</Text>
					</div>
				)}
			</LEOSlideLayout>
		);
	},
);

export default TrailSlide;

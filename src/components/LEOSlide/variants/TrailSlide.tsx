import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';

import styles from '../LEOSlide.module.css';
import DifficultySticker from '../../DifficultySticker';
import Icon from '../../Icon';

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
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{data.category}
					</Text>
				)}
				{!!data.primary_cat?.title && (
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{data.primary_cat.title}
					</Text>
				)}
				{!!data.distance && (
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						<Icon
							appearance='regular'
							iconSize='sm'
							widthType='fixed'
							name='person-hiking'
						/>
						{data.distance}
					</Text>
				)}
			</LEOSlideLayout>
		);
	},
);

export default TrailSlide;

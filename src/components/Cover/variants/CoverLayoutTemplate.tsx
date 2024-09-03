import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithChildren,
	HeadingType,
} from '../../../types/shared';
import { Text } from '../../Text';
import { DataType } from '../../../types/data-types';
import SlideMedia from '../../SlideMedia';
import Sticker from '../../Sticker';
import DateComponent from '../../Date';
import DifficultySticker from '../../DifficultySticker';
import styles from '../Cover.module.css';

export type CoverLayoutTemplateProps = {
	data: DataType;
	heading?: HeadingType;
	stickerType?:
		| 'sticker'
		| 'date'
		| 'difficulty'
		| 'media'
		| 'blog'
		| 'viator'
		| 'none';
	stickerTitle?: string;
	sizeVariant: 'md' | 'lg';
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLElement>;

const CoverLayoutTemplate = forwardRef<
	HTMLElement,
	CoverLayoutTemplateProps
>(function CoverLayoutTemplate(
	{
		data,
		heading = 2,
		stickerType,
		stickerTitle,
		sizeVariant,
		className = '',
		children,
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: ['cover-template', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<article
			className={classes}
			ref={ref}
			aria-labelledby={`${data._id}_title`}
			{...otherProps}
		>
			{!!data.isDTN && (
				<Text
					as='span'
					variant='textXs'
					weight='medium'
					className={styles.sponsored}
				>
					Sponsored
				</Text>
			)}

			<div className={styles['cover-inner']}>
				<SlideMedia
					asset={{
						id: data.asset._id,
						defaultSource: {
							imageUrl: data.asset.thumbnail,
						},
						altText: data.asset.altText,
						videoSource:
							data.asset.type === 'video'
								? data.asset.videourl
								: undefined,
						videoAltText:
							data.asset.type === 'video'
								? data.asset.altText
								: undefined,
					}}
					type={data.asset.type}
					hasTripBuilder={data.hasTripBuilder}
					favoritesData={
						data.recid
							? {
									type: data.type,
									id: data.recid,
							  }
							: undefined
					}
					favBtnPadding={sizeVariant === 'md' ? 20 : 32}
					link={data.link}
					aria-label={data.title}
					aspectRatio={
						sizeVariant === 'md' ? [3, 2] : [580, 386]
					}
				/>

				<div className={styles.details}>
					{stickerType === 'sticker' && stickerTitle && (
						<Sticker
							className={styles['cover-tag']}
							colorVariant='brand'
							size={
								sizeVariant === 'md'
									? 'small'
									: 'medium'
							}
							title={stickerTitle}
						/>
					)}
					{stickerType === 'date' && data.nextDate && (
						<DateComponent
							className={styles['date-box']}
							variant='sticker'
							sizeVariant='sm'
							date={data.nextDate}
						/>
					)}
					{stickerType === 'difficulty' &&
						data.difficulty &&
						['easy', 'moderate', 'difficult'].includes(
							data.difficulty,
						) && (
							<DifficultySticker
								className={styles['cover-tag']}
								level={data.difficulty}
							/>
						)}
					{stickerType === 'media' && stickerTitle && (
						<>
							<p className='sr-only'>
								{stickerTitle}{' '}
								{stickerTitle === '1'
									? 'Photo'
									: 'Photos'}
							</p>
							<Sticker
								aria-hidden='true'
								className={styles['cover-media-tag']}
								startIcon={{
									name: 'camera',
									appearance: 'regular',
								}}
								colorVariant='dark'
								size='large'
								title={stickerTitle}
							/>
						</>
					)}
					{stickerType === 'blog' && data.cats && (
						<Text
							className={styles['cover-header-tag']}
							variant={
								sizeVariant === 'md'
									? 'textXs'
									: 'textMd'
							}
							weight='medium'
						>
							{data.cats[0].title}
						</Text>
					)}

					<Text
						className={styles['cover-title']}
						id={`${data._id}_title`}
						as={`h${heading}`}
						variant={
							sizeVariant === 'md'
								? 'textLg'
								: 'displayXs'
						}
						weight='semibold'
					>
						{data.title}
					</Text>

					{children}
				</div>
			</div>
		</article>
	);
});

export default CoverLayoutTemplate;

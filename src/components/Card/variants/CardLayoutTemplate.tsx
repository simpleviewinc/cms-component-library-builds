import React, { forwardRef } from 'react';
import { faCamera } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import {
	SVComponentWithChildren,
	HeadingType,
} from '../../../types/shared';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import SlideMedia from '../../SlideMedia';
import Sticker from '../../Sticker';
import DateComponent from '../../Date/DateComponent';
import PhotoCredit from '../../PhotoCredit';
import DifficultySticker from '../../DifficultySticker';
import styles from '../Card.module.css';

export type CardLayoutTemplateProps = {
	data: DataType;
	heading?: HeadingType;
	stickerType?:
		| 'sticker'
		| 'mini-date'
		| 'difficulty'
		| 'media'
		| 'blog'
		| 'viator'
		| 'none';
	stickerTitle?: string;
	photoCredit?: string;
	hidePhotoCreditIcon?: boolean;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLElement>;

const CardLayoutTemplate = forwardRef<
	HTMLElement,
	CardLayoutTemplateProps
>(function CardLayoutTemplate(
	{
		data,
		heading = 2,
		className = '',
		stickerType = 'none',
		stickerTitle = '',
		photoCredit = undefined,
		hidePhotoCreditIcon = false,
		children,
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			stickerType,
			photoCredit !== undefined ? 'photo-credit' : '',
			data.asset.type === 'video' ? 'default-video' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<article
			className={classes}
			ref={ref}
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
			<div className={styles['card-inner']}>
				<div className={styles.details}>
					{photoCredit && photoCredit !== '' && (
						<PhotoCredit
							className={styles['card-photo-tag']}
							hideIcon={hidePhotoCreditIcon}
							variant='contained'
							title={photoCredit}
						/>
					)}
					{stickerType === 'sticker' && stickerTitle && (
						<Sticker
							className={styles['card-tag']}
							colorVariant='brand'
							size='medium'
							title={stickerTitle}
						/>
					)}
					{stickerType === 'mini-date' && data.nextDate && (
						<DateComponent
							className={styles['date-box']}
							variant='sticker'
							date={data.nextDate}
						/>
					)}
					{stickerType === 'difficulty' &&
						data.difficulty && (
							<DifficultySticker
								className={styles['card-tag']}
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
								className={styles['card-media-tag']}
								startIcon={{
									def: faCamera,
								}}
								colorVariant='dark'
								size='large'
								title={stickerTitle}
							/>
						</>
					)}
					{stickerType === 'blog' && data.cats && (
						<Text
							className={styles['card-header-tag']}
							variant='textXs'
							weight='medium'
						>
							{data.cats[0].title}
						</Text>
					)}
					<Text
						className={styles['card-title']}
						as={`h${heading}`}
						variant='textMd'
						weight='semibold'
					>
						<WrapLink
							link={data.link}
							className={styles['card-link']}
						>
							{data.title}
						</WrapLink>
					</Text>
					{children}
				</div>

				<SlideMedia
					className={styles['card-img-cont']}
					asset={{
						id: data.asset._id,
						defaultSource: {
							imageUrl: data.asset.thumbnail,
						},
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
					favBtnPadding={28}
					hasTripBuilder={data.hasTripBuilder}
					favoritesData={
						data.recid
							? {
									type: data.type,
									id: data.recid,
							  }
							: undefined
					}
				/>
			</div>
		</article>
	);
});

export default CardLayoutTemplate;

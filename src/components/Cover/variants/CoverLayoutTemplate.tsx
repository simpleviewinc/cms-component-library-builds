import React, { useState, lazy, forwardRef, Suspense } from 'react';
import { faCamera } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithChildren,
	HeadingType,
} from '../../../types/shared';
import { Text } from '../../Text';
import { DataType } from '../../../types/data-types';
import FavoriteButton from '../../FavoriteButton';
import { WrapLink } from '../../Link';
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
		className = '',
		style,
		children,
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'cover-template',
			data.asset.type === 'video' ? 'has-video' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const [lightBoxOpen, setLightBoxOpen] = useState<
		boolean | boolean[]
	>(false);

	const LightboxButton = lazy(() => import('../../LightboxButton'));
	const LightboxMedia = lazy(() => import('../../LightboxMedia'));
	const PlayButton = lazy(() => import('../../PlayButton'));

	return (
		<article
			className={classes}
			ref={ref}
			aria-labelledby={`${data._id}_title`}
			style={
				{
					'--cover-title-wrap': `${
						className === 'wrap-title'
							? 'break-word'
							: 'normal'
					}`,
					'--cover-image-background': `url(${data.asset.thumbnail})`,
					...style,
				} as React.CSSProperties
			}
			{...otherProps}
		>
			<div className={styles.details}>
				{stickerType === 'sticker' && stickerTitle && (
					<Sticker
						className={styles['cover-tag']}
						colorVariant='brand'
						size='small'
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
							{stickerTitle === '1' ? 'Photo' : 'Photos'}
						</p>
						<Sticker
							aria-hidden='true'
							className={styles['cover-media-tag']}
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
						className={styles['cover-header-tag']}
						variant='textXs'
						weight='medium'
					>
						{data.cats[0].title}
					</Text>
				)}

				<WrapLink
					className={styles['cover-title-wrapper']}
					link={data.link}
				>
					<Text
						className={styles['cover-title']}
						id={`${data._id}_title`}
						as={`h${heading}`}
						variant='textMd'
						weight='semibold'
					>
						{data.title}
					</Text>
				</WrapLink>
				{children}
			</div>

			<div
				role='img'
				aria-label={data.title}
				className={styles.image}
			/>
			{data.hasTripBuilder && data.recid && (
				<FavoriteButton
					favoritesData={{
						type: data.type,
						id: data.recid,
					}}
				/>
			)}
			{data.asset.type === 'video' && data.asset.videourl && (
				<Suspense fallback={<div />}>
					<LightboxButton
						isOpen={lightBoxOpen}
						setIsOpen={setLightBoxOpen}
						aria-label='Play Video'
						aria-atomic
						aria-relevant='all'
						aria-live='polite'
						className={styles['play-button']}
					>
						<PlayButton
							size='large'
							isButton={false}
						/>
					</LightboxButton>
					<LightboxMedia
						media={{
							source: data.asset.videourl,
							caption: data.asset.altText,
							isOpen: lightBoxOpen,
						}}
						type='video'
						isOpen={lightBoxOpen}
						setIsOpen={setLightBoxOpen}
						aria-hidden={!lightBoxOpen}
					/>
				</Suspense>
			)}
		</article>
	);
});

export default CoverLayoutTemplate;

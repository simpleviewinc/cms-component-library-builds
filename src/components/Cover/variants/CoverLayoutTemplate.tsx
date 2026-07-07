import React, { useState, lazy, Suspense } from 'react';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithChildrenAndRef,
	SVSharedCollectionTypeBase,
} from '../../../types/shared';
import { Text } from '../../Text';
import FavoriteButton from '../../FavoriteButton';
import { WrapLink } from '../../Link';
import styles from '../Cover.module.css';

export type CoverLayoutTemplateProps = Pick<
	SVSharedCollectionTypeBase,
	| 'title'
	| 'link'
	| 'heading'
	| 'id'
	| 'asset'
	| 'favoritesKey'
	| 'hasTripBuilder'
	| 'sticker'
> &
	SVComponentWithChildrenAndRef<'article'>;

const CoverLayoutTemplate = ({
	asset,
	id,
	link,
	title,
	favoritesKey,
	hasTripBuilder,
	heading = 2,
	sticker,
	className = '',
	style,
	children,
	ref,
	...otherProps
}: CoverLayoutTemplateProps) => {
	const classes = getClasses({
		classes: [
			'cover-template',
			asset?.type === 'video' ? 'has-video' : '',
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

	const background =
		asset?.type === 'video' && asset?.coverImage?.defaultSource?.url
			? asset.coverImage.defaultSource.url
			: asset?.defaultSource?.url;

	return (
		<article
			className={classes}
			ref={ref}
			aria-labelledby={`${id}_title`}
			style={
				{
					'--cover-title-wrap': `${
						className === 'wrap-title'
							? 'break-word'
							: 'normal'
					}`,
					...(background
						? {
								'--cover-image-background': `url(${background})`,
						  }
						: {}),
					...style,
				} as React.CSSProperties
			}
			{...otherProps}
		>
			<div className={styles.details}>
				{sticker}
				<WrapLink
					className={styles['cover-title-wrapper']}
					link={link}
				>
					<Text
						className={styles['cover-title']}
						id={`${id}_title`}
						as={`h${heading}`}
						variant='textMd'
						weight='semibold'
					>
						{title}
					</Text>
				</WrapLink>
				{children}
			</div>

			<div
				role='img'
				aria-label={title}
				className={styles.image}
			/>
			{hasTripBuilder && id && favoritesKey && (
				<FavoriteButton
					favoritesData={{ type: favoritesKey, id }}
				/>
			)}
			{asset?.type === 'video' && asset?.defaultSource?.url && (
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
							kind: 'video',
							source: asset.defaultSource.url,
							caption: asset.altText,
							isOpen: lightBoxOpen,
						}}
						isOpen={lightBoxOpen}
						setIsOpen={setLightBoxOpen}
						aria-hidden={!lightBoxOpen}
					/>
				</Suspense>
			)}
		</article>
	);
};

export default CoverLayoutTemplate;

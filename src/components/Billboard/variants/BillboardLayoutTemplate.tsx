import React, { forwardRef, useState, useRef, useEffect } from 'react';
import {
	BillboardSlideProps,
	BillboardLayoutTemplateProps,
} from '../billboard-types';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import LineClamp from '../../LineClamp';
import PhotoCredit from '../../PhotoCredit';
import SlideMedia from '../../SlideMedia';
import Image from '../../Image';
import Link from '../../Link';
import styles from '../Billboard.module.css';

const BillboardLayoutTemplate = forwardRef<
	HTMLElement,
	BillboardLayoutTemplateProps
>(function BillboardLayoutTemplate(
	{ titleID, children, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: className.trim().split(' '),
		cssModules: [styles],
	});

	return (
		<section
			className={classes}
			ref={ref}
			aria-labelledby={`${titleID}_title`}
			{...otherProps}
		>
			<div className={styles['billboard-inner']}>{children}</div>
		</section>
	);
});

export const BillboardSlide = forwardRef<
	HTMLElement & HTMLDivElement,
	BillboardSlideProps
>(function BillboardSlide(
	{
		data,
		titleID = undefined,
		heading = 1,
		photoCredit = undefined,
		hidePhotoCreditIcon = false,
		hideButtonLink = false,
		buttonText = 'Learn More',
		hideSubtitle = false,
		hideDescription = false,
		variant = 'classic',
		titleGraphic = undefined,
		video = undefined,
		className = '',
		...otherProps
	},
	ref,
) {
	const [videoSource, setVideoSource] = useState<string | null>(null);
	const [videoFailedToLoad, setVideoFailedToLoad] =
		useState<boolean>(false);
	const [videoReady, setVideoReady] = useState<boolean>(false);
	const playerRef = useRef<HTMLVideoElement | null>(null);
	const classes = getClasses({
		classes: [
			'billboard-slide',
			videoReady ? 'video-loaded' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const OuterComponent: React.ElementType =
		variant === 'slim' || variant === 'mosaic' ? 'div' : 'article';
	const subtitle = (() => {
		if (data.isDTN) return 'Sponsored';
		if (data.subtitle?.trim().length && !hideSubtitle)
			return data.subtitle;
		return undefined;
	})();
	const description = (
		<Text
			className={styles['billboard-description']}
			variant='bodySm'
			weight='medium'
		>
			{data.description}
		</Text>
	);
	const descriptionRender = (() => {
		if (data.isDTN) return description;
		if (hideDescription) return null;
		return (
			<LineClamp
				className={styles['billboard-description-clamp']}
				maxLine={2}
			>
				{description}
			</LineClamp>
		);
	})();
	const imageRender = (
		<div className={styles['billboard-image-outer']}>
			{!!photoCredit?.trim().length && (
				<PhotoCredit
					className={styles['billboard-credit']}
					hideIcon={hidePhotoCreditIcon}
					variant='contained'
					title={photoCredit}
				/>
			)}
			{!!data?.asset && (
				<SlideMedia
					className={styles['billboard-img-cont']}
					asset={{
						id: data.asset._id,
						defaultSource: {
							imageUrl: data.asset.thumbnail,
						},
						altText: data.asset.altText,
						loading: 'eager',
					}}
					type={data.asset.type}
					aria-label={data.title}
				/>
			)}
			{variant === 'video' && !!video && (
				<div className={styles['video-outer']}>
					<video
						ref={playerRef}
						className={styles['billboard-video-player']}
						autoPlay
						loop
						muted
						playsInline
					>
						{!!videoSource && (
							<source
								src={videoSource}
								type='video/mp4'
							/>
						)}

						{!!video.tracks?.length &&
							!!videoSource &&
							video.tracks.map((track) => {
								return (
									<track
										key={`track-${track.srclang}`}
										label={track.label}
										kind={track.kind}
										srcLang={track.srclang}
										src={track.src}
										default={track.isDefault}
									/>
								);
							})}
					</video>
				</div>
			)}
		</div>
	);

	useEffect(() => {
		const vidRef = playerRef?.current;
		let timeout: ReturnType<typeof setTimeout>;

		if (
			!vidRef ||
			variant !== 'video' ||
			!video?.url ||
			videoFailedToLoad
		)
			return () => {};

		if (!videoSource) {
			setVideoSource(video.url);
			return () => {};
		}

		vidRef.load();

		function handleVideoLoad() {
			if (timeout) clearTimeout(timeout);
			setVideoReady(true);
		}

		vidRef.addEventListener('canplaythrough', handleVideoLoad);

		timeout = setTimeout(() => {
			setVideoSource(null);
			setVideoFailedToLoad(true);
		}, 10000); // give it 10 seconds

		return () => {
			vidRef.removeEventListener(
				'canplaythrough',
				handleVideoLoad,
			);
		};
	}, [videoSource, variant, video?.url, videoFailedToLoad]);

	return (
		<OuterComponent
			ref={ref}
			className={classes}
			{...otherProps}
		>
			<div className={styles['billboard-details']}>
				{variant === 'slim' ? (
					<Text
						className={styles['billboard-title']}
						id={`${data._id}_title`}
						as={`h${heading}`}
						variant='displayXs'
						weight='semibold'
					>
						{data.title}
					</Text>
				) : (
					<>
						<div className={styles['billboard-content']}>
							{variant === 'video' && !!titleGraphic && (
								<Image
									className={styles['title-graphic']}
									defaultSource={{
										imageUrl: titleGraphic.url,
									}}
									id={titleGraphic.id}
									aria-hidden='true'
								/>
							)}
							<hgroup
								role='group'
								aria-roledescription='Heading Group'
							>
								{!!subtitle && (
									<Text
										className={
											styles['billboard-subtitle']
										}
										variant={
											variant === 'video'
												? 'textMd'
												: 'textSm'
										}
										weight='medium'
										aria-roledescription='subtitle'
									>
										{subtitle}
									</Text>
								)}
								<Text
									className={
										styles['billboard-title']
									}
									id={
										titleID
											? `${titleID}_title`
											: undefined
									}
									as={`h${heading}`}
									variant='displayXs'
									weight='semibold'
								>
									{data.title}
								</Text>
							</hgroup>

							{!!data.description?.trim().length &&
								descriptionRender}
						</div>

						{!!data.link &&
							!!data.link.url &&
							!hideButtonLink &&
							buttonText !== '' && (
								<Link
									to={data.link}
									size='medium'
									variant='primary'
									className={
										styles['billboard-button']
									}
								>
									{buttonText}
								</Link>
							)}
					</>
				)}
			</div>

			{imageRender}
		</OuterComponent>
	);
});

export default BillboardLayoutTemplate;

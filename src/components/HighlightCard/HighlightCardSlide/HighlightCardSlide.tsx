import React, { forwardRef, useId } from 'react';
import { SVComponent, HeadingType } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import {
	useCloudinaryAsset,
	GenerateSourcesProps,
} from '../../../hooks';
import { Text } from '../../Text';
import LineClamp from '../../LineClamp';
import Image from '../../Image';
import DateComponent from '../../Date';
import Link, { WrapLink } from '../../Link';
import ErrorBoundary from '../../ErrorBoundary';
import styles from './HighlightCardSlide.module.css';

export type HighlightCardSlideProps = {
	/**
	 * Sets the slide title.
	 */
	title: string;
	/**
	 * Sets the slide description.
	 */
	description?: string;
	/**
	 * The date to render for events.
	 */
	date?: string;
	/**
	 * The asset url or public_id that sets the slide image.
	 */
	assetSource: string;
	/**
	 * The asset format of the image.
	 */
	assetFormat?: 'jpg' | 'avif' | 'webp' | 'png' | 'gif';
	/**
	 * The asset alt text for the slide image.
	 */
	assetAltText?: string;
	/**
	 * Tuple to set the aspect ratio, `[width, height]`
	 */
	aspectRatio?: [number, number];
	/**
	 * Sets the button text of the slide.
	 */
	buttonText?: string;
	/**
	 * Sets the url of the image, title, and button.
	 */
	url?: string;
	/**
	 * Determines the heading tag in the card's content section.
	 */
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

/**
 * The Highlight Card Slide component displays data as an image followed by text content. If a link is passed in, the entire card is clickable. Intended to be used in the `HighlightCards` component.
 */
const HighlightCardSlide = forwardRef<
	HTMLElement,
	HighlightCardSlideProps
>(function HighlightCardSlide(
	{
		title,
		description,
		date,
		assetSource,
		assetFormat = 'jpg',
		assetAltText,
		aspectRatio = [170, 96],
		buttonText,
		url,
		heading = 3,
		className = '',
		style = {},
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'highlight-card-slide',
			url ? 'has-link' : '',
			'slide',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const aspect = aspectRatio[0] / aspectRatio[1];
	const generateSourcesArgs: GenerateSourcesProps = {
		asset: assetSource,
		defaultSize: {
			width: 600,
			aspect,
		},
		sizes: [
			{
				minScreenWidth: '1000px',
				width: 1400,
				aspect,
			},
			{
				minScreenWidth: '600px',
				width: 1000,
				aspect,
			},
		],
		defaultFormat: assetFormat,
	};
	const { generateSources } = useCloudinaryAsset();
	const { defaultSource, sources } = generateSources(
		generateSourcesArgs,
	);

	const imgId = useId();
	return (
		<ErrorBoundary name='Highlight Card Slide'>
			<article
				className={classes}
				ref={ref}
				style={
					{
						'--image-aspect': `${aspect}`,
						...style,
					} as React.CSSProperties
				}
				{...otherProps}
			>
				<div className={styles['content-wrapper']}>
					<WrapLink
						className={styles['title-wraplink']}
						link={!buttonText && url ? { url } : undefined}
					>
						<Text
							className={styles.title}
							as={`h${heading}`}
							weight='semibold'
							variant='textMd'
						>
							{title}
						</Text>
					</WrapLink>
					<LineClamp
						className={styles['description-wrapper']}
						maxLine={4}
					>
						<Text
							className={styles.description}
							variant='bodySm'
							weight='regular'
						>
							{description}
						</Text>
					</LineClamp>
					{buttonText && url && (
						<Link
							className={styles['highlight-card-link']}
							to={{ url }}
							variant='primary'
						>
							<span>{buttonText}</span>
						</Link>
					)}
				</div>
				<div className={styles['image-wrapper']}>
					{!!assetSource && (
						<Image
							sources={sources}
							defaultSource={defaultSource}
							altText={assetAltText}
							id={imgId}
						/>
					)}
					{!!date && (
						<div className={styles['date-wrapper']}>
							<DateComponent
								className={styles['date-box']}
								variant='sticker'
								sizeVariant='xs'
								date={date}
							/>
						</div>
					)}
				</div>
			</article>
		</ErrorBoundary>
	);
});

export default HighlightCardSlide;

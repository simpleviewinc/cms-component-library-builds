import React from 'react';
import {
	SVComponentWithRef,
	HeadingType,
	ImageType,
} from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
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
	 * The image to render (MediaType format with sources)
	 */
	image: ImageType;
	/**
	 * Tuple to set the aspect ratio for CSS, `[width, height]`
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
} & SVComponentWithRef<'article'>;

/**
 * The Highlight Card Slide component displays data as an image followed by text content. If a link is passed in, the entire card is clickable. Intended to be used in the `HighlightCards` component.
 */
const HighlightCardSlide = ({
	title,
	description,
	date,
	image,
	aspectRatio = [170, 96],
	buttonText,
	url,
	heading = 3,
	className = '',
	style = {},
	ref,
	...otherProps
}: HighlightCardSlideProps) => {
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
					{!!image && (
						<Image
							sources={image.sources}
							defaultSource={image.defaultSource}
							altText={image.altText}
							id={image.id}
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
};

export default HighlightCardSlide;

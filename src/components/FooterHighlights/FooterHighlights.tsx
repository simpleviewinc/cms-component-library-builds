import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Image, { ImageType } from '../Image';
import { Text } from '../Text';
import { LinkAsset, WrapLink } from '../Link';
import styles from './FooterHighlights.module.css';

export type FooterHighlightSlide = {
	/**
	 * Optional heading level
	 */
	heading?: HeadingType;
	/**
	 * Title for the footer highlight
	 */
	title: string;
	/**
	 * Description text for the footer highlight
	 */
	description?: string;
	/**
	 * URL for the footer highlight
	 */
	link?: LinkAsset;
	/**
	 * Background image for the footer highlight
	 */
	image: ImageType;
	/**
	 * Icon for the footer highlight
	 */
	icon?: React.ReactNode;
};

export type FooterHighlightsProps = {
	/**
	 * Content to be displayed, supports a maximum of 3 slides
	 */
	slides: FooterHighlightSlide[];
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * Footer Highlights displays up to 3 slides above the footer.
 *
 * CSS Variables:
 * - `--footer-highlights-slide-media-bg`: The background gradient over the image
 * - `--footer-highlights-padding-inline`: Inline padding of the slide content
 * - `--footer-highlights-padding-block`: Block padding of the slide content
 * - `--footer-highlights-icon-gap`: Gap between the icon and text content
 * - `--footer-highlights-slide-gap`: Gap between slides
 * - `--footer-highlights-description-max-width`: Maximum width of the description text
 */
const FooterHighlights = forwardRef<
	HTMLDivElement,
	FooterHighlightsProps
>(function FooterHighlights(
	{ slides, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['footer-highlights', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	if (
		typeof process !== 'undefined' &&
		process.env.NODE_ENV !== 'production'
	) {
		if (!slides || !slides?.length) {
			// eslint-disable-next-line no-console
			console.warn(
				'FooterHighlights: No slides provided, nothing to render',
			);
		}
		if (slides?.length > 3) {
			// eslint-disable-next-line no-console
			console.warn(
				'FooterHighlights: More than 3 slides provided, only rendering the first 3',
			);
		}
	}

	if (!slides || !slides?.length) {
		return null;
	}

	return (
		<ErrorBoundary name='FooterHighlights'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{slides.slice(0, 3).map((slide) => (
					<article
						key={slide.title + slide.description}
						className={`slide ${styles.slide}`}
					>
						<div className={`content ${styles.content}`}>
							{!!slide.icon && (
								<div
									className={`icon-cont ${styles['icon-cont']}`}
								>
									{slide.icon}
								</div>
							)}
							<div
								className={`text-content ${styles['text-content']}`}
							>
								{!!slide.title && (
									<WrapLink
										className={`title-wrapper ${styles['title-wrapper']}`}
										link={slide.link}
									>
										<Text
											as={`h${
												slide.heading || 2
											}`}
											variant='displayXs'
											weight='bold'
											className={`title ${styles.title}`}
										>
											{slide.title}
										</Text>
									</WrapLink>
								)}
								{!!slide.description && (
									<Text
										as='p'
										variant='textMd'
										weight='medium'
										className={`description ${styles.description}`}
									>
										{slide.description}
									</Text>
								)}
							</div>
						</div>
						{!!slide.image?.id && (
							<div
								className={`img-cont ${styles['img-cont']}`}
							>
								<Image
									id={slide.image.id}
									className={`image-slide ${styles['image-slide']}`}
									sources={slide.image.sources}
									defaultSource={
										slide.image.defaultSource
									}
									altText={slide.image?.altText}
									loading={slide.image.loading}
								/>
							</div>
						)}
					</article>
				))}
			</div>
		</ErrorBoundary>
	);
});

export default FooterHighlights;

import React, { forwardRef } from 'react';
import { faAngleRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Image, { ImageType } from '../Image';
import { Text } from '../Text';
import Link from '../Link';
import styles from './NavigationCallout.module.css';
import Icon from '../Icon';

export type NavigationCalloutProps = {
	/**
	 * Optional heading for the callout
	 */
	heading?: HeadingType;
	/**
	 * Title for the callout
	 */
	title: string;
	/**
	 * Image component for the callout
	 */
	image: ImageType;
	/**
	 * Button label for the callout
	 */
	buttonLabel?: string;
	/**
	 * Button URL for the callout
	 */
	buttonUrl?: string;
	/**
	 * Icon for the callout
	 */
	icon: React.ReactNode;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * This component is used to display a callout with an image and text. It is intended for use with the `Navigation` component.
 */
const NavigationCallout = forwardRef<
	HTMLDivElement,
	NavigationCalloutProps
>(function NavigationCallout(
	{
		className = '',
		heading = 3,
		title,
		image,
		buttonLabel,
		buttonUrl,
		icon,
		...args
	},
	ref,
) {
	const classes = getClasses({
		classes: ['navigation-callout', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const shouldRenderButton = !!buttonUrl && !!buttonLabel;

	return (
		<ErrorBoundary name='NavigationCallout'>
			<article
				ref={ref}
				className={classes}
				{...args}
			>
				{!!image?.id && (
					<div className={styles['img-cont']}>
						<Image
							id={image.id}
							className={styles['image-slide']}
							sources={image.sources}
							defaultSource={image.defaultSource}
							altText={image?.altText}
							loading={image.loading}
						/>
					</div>
				)}
				<div className={styles.content}>
					{!!icon && (
						<div className={styles['icon-container']}>
							{icon}
						</div>
					)}
					{!!title && (
						<Text
							as={`h${heading}`}
							variant='textLg'
							weight='bold'
							className={styles.title}
						>
							{title}
						</Text>
					)}
					{shouldRenderButton && (
						<Link
							className={styles['read-more']}
							to={{ url: buttonUrl }}
							size='xxlarge'
							variant='linkWhite'
						>
							{buttonLabel}
							<Icon
								className={styles['arrow-icon']}
								def={faAngleRight}
								widthType='fixed'
								iconSize='md'
							/>
						</Link>
					)}
				</div>
			</article>
		</ErrorBoundary>
	);
});

export default NavigationCallout;

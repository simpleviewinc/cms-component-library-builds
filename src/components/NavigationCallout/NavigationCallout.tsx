import React, { ReactNode, forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Image, { ImageType } from '../Image';
import { Text } from '../Text';
import Link, { LinkAsset } from '../Link';
import styles from './NavigationCallout.module.css';
import Icon from '../Icon';

export type NavigationCalloutProps = {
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
	icon: ReactNode;
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

// TODO: Describe the component below. This description acts as Storybook documentation.
/*
 * This component is used to display a callout with an image and text. It is intended for use with the `Navigation` component.
 */
const NavigationCallout = forwardRef<
	HTMLDivElement,
	NavigationCalloutProps
>(function NavigationCallout(
	{
		className = '',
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

	const ariaLabel = args?.['aria-label'];
	const sanitizedArgs = { ...args };
	delete sanitizedArgs['aria-label'];
	const shouldRenderImage = buttonUrl && buttonLabel;

	return (
		<ErrorBoundary name='NavigationCallout'>
			<article
				ref={ref}
				className={classes}
				{...sanitizedArgs}
				style={{ width: image.defaultSource.width }}
			>
				<div className={styles['img-cont']}>
					<Image
						className={styles['image-slide']}
						sources={image.sources}
						defaultSource={image.defaultSource}
						altText={image?.altText}
						loading={image.loading}
					/>
				</div>
				<div className={styles.content}>
					{icon && (
						<div className={styles['icon-container']}>
							{icon}
						</div>
					)}
					<Text
						as='h3'
						variant='textLg'
						weight='bold'
						className={styles.title}
					>
						{title}
					</Text>
					{shouldRenderImage && (
						<>
							<Link
								className={styles['read-more']}
								to={{ url: buttonUrl }}
								size='xxlarge'
								variant='linkWhite'
							>
								{buttonLabel}
								<Icon
									className={styles['arrow-icon']}
									name='angle-right'
									appearance='solid'
									widthType='fixed'
									iconSize='md'
								/>
							</Link>
						</>
					)}
				</div>
			</article>
		</ErrorBoundary>
	);
});

export default NavigationCallout;

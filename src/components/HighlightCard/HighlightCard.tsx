import React, { forwardRef, useId } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './HighlightCard.module.css';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import HighlightCardSlide from './HighlightCardSlide/HighlightCardSlide';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import { CollectionsType } from '../../types/collections/CollectionsType';

export type HighlightCardProps = {
	/**
	 * The data array to render
	 */
	dataArray?: CollectionsType[];
	/**
	 * The title for the heading area
	 */
	rowTitle?: string;
	/**
	 * The view all button name for the heding area
	 */
	rowButtonName?: string;
	/**
	 * The link props for the view all button
	 */
	rowLink?: LinkProps;
	/**
	 * The end icon for the view all button
	 */
	rowLinkEndIcon?: IconProps;
	/**
	 * The heading of the row component
	 */
	rowHeading?: HeadingType;
	/**
	 * The heading of the slides
	 */
	heading?: HeadingType;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The HighlightCard component displays between 2 and 4 highlight cards in a row.
 *
 * If the `dataArray` prop is empty or contains less than 2 slides, the component will not render anything.
 *
 * If the `dataArray` prop contains more than 4 slides, the component will only display the first 4 slides.
 */
const HighlightCard = forwardRef<HTMLDivElement, HighlightCardProps>(
	function HighlightCard(
		{
			dataArray: dataArrayArg = [],
			rowTitle,
			rowHeading = 2,
			heading = 3,
			rowLink,
			rowLinkEndIcon = {
				name: 'chevron-right',
				appearance: 'solid',
				iconSize: 'sm',
			},
			rowButtonName: buttonLabel = 'View All',
			className = '',
			fullwidth,
			...otherProps
		},
		ref,
	) {
		const id = `highlight-card-${useId()}`;

		if (dataArrayArg.length < 2) {
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.error(
					`HighlightCard: dataArray must contain at least 2 slides, got ${dataArrayArg.length}, component will not render.`,
				);
			}

			return null;
		}

		if (dataArrayArg.length > 4) {
			if (
				typeof process !== 'undefined' &&
				process.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					`HighlightCard: dataArray must contain at most 4 slides, got ${dataArrayArg.length}, component will only display the first 4 slides.`,
				);
			}
		}

		const dataArray = dataArrayArg.slice(0, 4);

		const classes = getClasses({
			classes: [
				'highlight-card',
				`slide-count-${dataArray.length}`,
				fullwidth ? 'full-width' : 'contained-width',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='HighlightCard'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					<CollectionHeader
						title={rowTitle}
						heading={rowHeading}
						link={rowLink}
						linkEndIcon={rowLinkEndIcon}
						buttonName={buttonLabel}
					/>
					<div
						className={`row-wrapper ${styles['row-wrapper']} container-wrapper ${styles['container-wrapper']}`}
					>
						{dataArray.map((slide) => (
							<HighlightCardSlide
								key={`${id}-${slide.title}`}
								title={slide.title || ''}
								// description={slide?.description}
								// date={slide?.date}
								// assetSource={slide?.assetSource}
								// assetFormat={slide?.assetFormat}
								// assetAltText={slide?.assetAltText}
								// aspectRatio={slide?.aspectRatio}
								// buttonText={slide?.buttonText}
								// url={slide?.url}
								// heading={heading}
							/>
						))}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default HighlightCard;

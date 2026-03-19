import React, { useId } from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import HighlightCardSlide, {
	HighlightCardSlideProps,
} from './HighlightCardSlide/HighlightCardSlide';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import styles from './HighlightCard.module.css';

export type HighlightCardProps = {
	/**
	 * The data array to render
	 */
	dataArray?: (HighlightCardSlideProps & { slideId?: string })[];
	/**
	 * The title for the heading area
	 */
	headingTitle?: string;
	/**
	 * The view all button name for the heding area
	 */
	headingButtonText?: string;
	/**
	 * The link props for the view all button
	 */
	headingLink?: LinkProps;
	/**
	 * The end icon for the view all button
	 */
	headingLinkEndIcon?: IconProps;
	/**
	 * The heading tag level for the heading title
	 */
	heading?: HeadingType;
	/**
	 * The heading tag level for the slide title
	 */
	slideHeading?: HeadingType;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
	/**
	 * The text of the read more button if not provided at the slide level
	 */
	defaultButtonText?: string;
} & SVComponentWithRef;

/**
 * The HighlightCard component displays between 2 and 4 highlight cards in a row.
 *
 * If the `dataArray` prop is empty or contains less than 2 slides, the component will not render anything.
 *
 * If the `dataArray` prop contains more than 4 slides, the component will only display the first 4 slides.
 */
const HighlightCard = ({
	dataArray: dataArrayArg = [],
	headingTitle,
	heading = 2,
	slideHeading = 3,
	headingLink,
	headingLinkEndIcon = {
		def: faChevronRight,
		iconSize: 'sm',
	},
	headingButtonText = 'View All',
	className = '',
	fullwidth = false,
	defaultButtonText = 'Read More',
	ref,
	...otherProps
}: HighlightCardProps) => {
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
					title={headingTitle}
					heading={heading}
					link={headingLink}
					linkEndIcon={headingLinkEndIcon}
					buttonName={headingButtonText}
				/>
				<div
					className={`container-wrapper ${styles['container-wrapper']}`}
				>
					{dataArray.map(({ slideId, ...slide }) => (
						<div
							key={`${id}-${slideId}`}
							id={`${id}-${slideId}`}
							className={`container-root ${styles['container-root']}`}
						>
							<HighlightCardSlide
								{...slide}
								buttonText={
									slide.buttonText ||
									defaultButtonText
								}
								heading={slide.heading || slideHeading}
							/>
						</div>
					))}
				</div>
			</div>
		</ErrorBoundary>
	);
};
export default HighlightCard;

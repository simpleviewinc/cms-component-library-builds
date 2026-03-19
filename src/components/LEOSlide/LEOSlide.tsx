import React from 'react';
import {
	DiscriminatedComponentUnion,
	SVComponentWithChildrenAndRef,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import LodgingSlide from './variants/LodgingSlide';
import AttractionSlide from './variants/AttractionSlide';
import EventSlide from './variants/EventSlide';
import OfferSlide from './variants/OfferSlide';
import RestaurantSlide from './variants/RestaurantSlide';
import TourSlide from './variants/TourSlide';
import ErrorBoundary from '../ErrorBoundary';
import styles from './LEOSlide.module.css';

export const LEOSlideVariants = {
	lodging: LodgingSlide,
	attraction: AttractionSlide,
	event: EventSlide,
	offer: OfferSlide,
	restaurant: RestaurantSlide,
	tour: TourSlide,
};

export type LEOSlideProps = {
	/**
	 * An option to set/override the size of the Slide. Small is column format, large is row format. Large will shift to share the small format when the viewport is mobile. Small will override the Large variant on desktop views.
	 */
	sizeVariant?: 'sm' | 'md' | 'lg';
} & SVComponentWithChildrenAndRef &
	DiscriminatedComponentUnion<typeof LEOSlideVariants>;

/**
 * The LEO Slide displays data for LEO layouts with an image with a text
 */
const LEOSlide = ({
	type,
	sizeVariant = 'lg',
	className = '',
	...otherProps
}: LEOSlideProps) => {
	const classes = getClasses({
		classes: [
			'leo-slide',
			'slide',
			sizeVariant,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const sharedProps = {
		className: classes,
		...otherProps,
	};

	if (type in LEOSlideVariants) {
		const Component = LEOSlideVariants[type];

		return (
			<ErrorBoundary name={`${type} LEO Slide`}>
				<Component {...sharedProps} />
			</ErrorBoundary>
		);
	}

	return <ErrorBoundary name='LEO Slide' />;
};

export default LEOSlide;

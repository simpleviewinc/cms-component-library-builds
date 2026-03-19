import React from 'react';
import {
	SVComponentWithRef,
	DiscriminatedComponentUnion,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import LodgingCard from './variants/LodgingCard';
import AttractionCard from './variants/AttractionCard';
import BlogCard from './variants/BlogCard';
import EventCard from './variants/EventCard';
import MediaGalleryCard from './variants/MediaGalleryCard';
import NavItemCard from './variants/NavItemCard';
import OfferCard from './variants/OfferCard';
import RestaurantCard from './variants/RestaurantCard';
import DefaultCard from './variants/DefaultCard';
import TourCard from './variants/TourCard';
import TrailCard from './variants/TrailCard';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Card.module.css';

export const cardComponentMap = {
	default: DefaultCard,
	lodging: LodgingCard,
	attraction: AttractionCard,
	blog: BlogCard,
	event: EventCard,
	mediagallery: MediaGalleryCard,
	navItem: NavItemCard,
	offer: OfferCard,
	restaurant: RestaurantCard,
	tour: TourCard,
	trail: TrailCard,
} as const;

export type CardProps = {
	/**
	 * Option to show or hide the camera icon when using the photoCredit.
	 */
	hidePhotoCreditIcon?: boolean;
} & SVComponentWithRef<'article'> &
	DiscriminatedComponentUnion<typeof cardComponentMap>;

/**
 * The Card component displays data as an image followed by text content. If a link is passed in, the entire card is clickable. If a video is passed in, clicking the video play button will make a video player appear in a lightbox.
 */
const Card = ({
	heading = 2,
	credit = undefined,
	hidePhotoCreditIcon = true,
	className = '',
	ref,
	...otherProps
}: CardProps) => {
	const { type } = otherProps;
	const classes = getClasses({
		classes: ['card', 'slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const sharedProps = {
		heading,
		className: classes,
		ref,
		...otherProps,
	};

	if (type in cardComponentMap) {
		const Component = cardComponentMap[type];

		return (
			<ErrorBoundary name={`Card (${type})`}>
				<Component {...sharedProps} />
			</ErrorBoundary>
		);
	}
	return (
		<ErrorBoundary name='Slide Card'>
			<DefaultCard
				credit={credit}
				hidePhotoCreditIcon={hidePhotoCreditIcon}
				{...sharedProps}
			/>
		</ErrorBoundary>
	);
};

export default Card;

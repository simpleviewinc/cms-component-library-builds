import React from 'react';
import {
	SVComponentWithRef,
	DiscriminatedComponentUnion,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import LodgingImageTidbit from './variants/LodgingImageTidbit';
import AttractionImageTidbit from './variants/AttractionImageTidbit';
import BlogImageTidbit from './variants/BlogImageTidbit';
import EventImageTidbit from './variants/EventImageTidbit';
import OfferImageTidbit from './variants/OfferImageTidbit';
import RestaurantImageTidbit from './variants/RestaurantImageTidbit';
import DefaultImageTidbit from './variants/DefaultImageTidbit';
import TourImageTidbit from './variants/TourImageTidbit';
import TrailImageTidbit from './variants/TrailImageTidbit';
import NavItemImageTidbit from './variants/NavItemImageTidbit';
import MediaGalleryImageTidbit from './variants/MediaGalleryImageTidbit';
import ErrorBoundary from '../ErrorBoundary';
import styles from './ImageTidbit.module.css';

export const imageTidbitComponentMap = {
	default: DefaultImageTidbit,
	lodging: LodgingImageTidbit,
	attraction: AttractionImageTidbit,
	blog: BlogImageTidbit,
	event: EventImageTidbit,
	mediagallery: MediaGalleryImageTidbit,
	navItem: NavItemImageTidbit,
	offer: OfferImageTidbit,
	restaurant: RestaurantImageTidbit,
	tour: TourImageTidbit,
	trail: TrailImageTidbit,
} as const;

export type ImageTidbitProps = {
	/**
	 * An option to hide or display the photo credit for the Default slide variant only.
	 */
	hidePhotoCredit?: boolean;
} & SVComponentWithRef<'article'> &
	DiscriminatedComponentUnion<typeof imageTidbitComponentMap>;
/**
 * Image tidbits are used to display a small amount of information with an image.
 */

const ImageTidbit = ({
	type,
	heading = 3,
	className = '',
	hidePhotoCredit,
	ref,
	...otherProps
}: ImageTidbitProps) => {
	const classes = getClasses({
		classes: ['image-tidbit', type, ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const sharedProps = {
		heading,
		className: classes,
		ref,
		...otherProps,
	};

	if (type in imageTidbitComponentMap) {
		const Component = imageTidbitComponentMap[type];

		return (
			<ErrorBoundary name={`Image Tidbit (${type})`}>
				<Component {...sharedProps} />
			</ErrorBoundary>
		);
	}

	return (
		<ErrorBoundary name='Slide Image Tidbit'>
			<DefaultImageTidbit
				hidePhotoCredit={hidePhotoCredit}
				{...sharedProps}
			/>
		</ErrorBoundary>
	);
};

export default ImageTidbit;

import React from 'react';
import {
	DiscriminatedComponentUnion,
	SVComponentWithChildrenAndRef,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import LodgingDetail from './variants/LodgingDetail';
import AttractionDetail from './variants/AttractionDetail';
import EventDetail from './variants/EventDetail';
import OfferDetail from './variants/OfferDetail';
import RestaurantDetail from './variants/RestaurantDetail';
import TourDetail from './variants/TourDetail';
import ErrorBoundary from '../ErrorBoundary';
import styles from './LEODetail.module.css';

export const LEODetailVariants = {
	lodging: LodgingDetail,
	restaurant: RestaurantDetail,
	event: EventDetail,
	tour: TourDetail,
	attraction: AttractionDetail,
	offer: OfferDetail,
};

export type LEODetailProps = SVComponentWithChildrenAndRef &
	DiscriminatedComponentUnion<typeof LEODetailVariants> &
	React.HTMLAttributes<HTMLElement>;

/**
 * The LEO Detail displays data in set LEO layouts with an image, relevant text and accordion.
 */
const LEODetail = ({
	type,
	className = '',
	ref,
	...otherProps
}: LEODetailProps) => {
	const classes = getClasses({
		classes: [
			'leo-detail',
			'detail',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const sharedProps = {
		className: classes,
		ref,
		...otherProps,
	};

	if (type in LEODetailVariants) {
		const Component = LEODetailVariants[type];

		return (
			<ErrorBoundary name={`${type} LEO Detail`}>
				<Component {...sharedProps} />
			</ErrorBoundary>
		);
	}

	return <ErrorBoundary name='LEO Detail' />;
};

export default LEODetail;

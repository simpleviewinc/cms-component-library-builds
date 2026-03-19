import React, { useMemo } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import LEODetailLayout, {
	LEODetailLayoutProps,
} from '../layout/LEODetailLayout/LEODetailLayout';
import { accordionTabFactory } from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import TripAdvisorReviews from '../layout/TripAdvisorReviews';
import PriceScale, { PriceRatingType } from '../../PriceScale';
import HoursOpen from '../layout/HoursOpen';
import Socials from '../layout/Socials';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import styles from './RestaurantDetail.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

type RestaurantDetailProps = Pick<
	SVSharedCollectionTypeBase,
	| 'description'
	| 'address'
	| 'phone'
	| 'phoneTollFree'
	| 'email'
	| 'region'
	| 'category'
	| 'websiteUrl'
	| 'hoursOfOperation'
	| 'tripAdvisor'
	| 'social'
	| 'longitude'
	| 'latitude'
	| 'amenities'
	| 'similar'
> & {
	priceRating?: PriceRatingType;
} & LEODetailLayoutProps;

const RestaurantDetail = ({
	description,
	address,
	phone,
	phoneTollFree,
	email,
	region,
	category,
	websiteUrl,
	priceRating,
	hoursOfOperation,
	tripAdvisor,
	social,
	longitude,
	latitude,
	amenities,
	similar,
	sidebarChildren,
	headerChildren,
	accordionTabs,
	className = '',
	...otherProps
}: RestaurantDetailProps) => {
	const classes = getClasses({
		classes: [
			'leo-detail-restaurant',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const hasContactInfo = address || phone || phoneTollFree || email;

	const headerChildrenEls = (
		<div className={styles['header-content-wrapper']}>
			<HeaderText text={[region?.title, category?.title]} />
			{websiteUrl && <UrlButton url={websiteUrl} />}
		</div>
	);

	const sidebarChildrenEls = (
		<div className={styles['sidebar-wrapper']}>
			<div className={styles['contact-wrapper']}>
				{priceRating && (
					<div className={styles['price-wrapper']}>
						<span className={styles['price-wrapper-label']}>
							Price:{' '}
						</span>
						<PriceScale level={priceRating} />
					</div>
				)}
				{hasContactInfo && (
					<SidebarListingContactDetails
						address={address}
						phone={phone}
						phoneTollFree={phoneTollFree}
						email={email}
					/>
				)}
			</div>
			{hoursOfOperation && (
				<HoursOpen hoursOfOperation={hoursOfOperation} />
			)}
			{tripAdvisor && <TripAdvisorReviews {...tripAdvisor} />}
			{social && <Socials socials={social} />}
			{websiteUrl && (
				<UrlButton
					className='hide-on-mobile'
					url={websiteUrl}
					variant='link'
					useEndIcon
				/>
			)}
		</div>
	);

	const accordionTabEls = useMemo(
		() => [
			...accordionTabFactory.overview({ description }),
			...accordionTabFactory.map({ longitude, latitude }),
			...accordionTabFactory.amenities({ amenities }),
			...accordionTabFactory.similar({ similar }),
		],
		[description, longitude, latitude, amenities, similar],
	);

	return (
		<ErrorBoundary name='Restaurant Detail'>
			<LEODetailLayout
				className={classes}
				headerChildren={headerChildren || headerChildrenEls}
				sidebarChildren={sidebarChildren || sidebarChildrenEls}
				accordionTabs={accordionTabs || accordionTabEls}
				defaultOpenAccordionTab='overview'
				favoritesKey='restaurant'
				{...otherProps}
			/>
		</ErrorBoundary>
	);
};

export default RestaurantDetail;

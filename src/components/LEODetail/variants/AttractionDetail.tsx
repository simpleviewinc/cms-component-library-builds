import React, { useMemo } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import LEODetailLayout, {
	LEODetailLayoutProps,
} from '../layout/LEODetailLayout/LEODetailLayout';
import { accordionTabFactory } from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import TripAdvisorReviews from '../layout/TripAdvisorReviews';
import HoursOpen from '../layout/HoursOpen';
import Socials from '../layout/Socials';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import styles from './AttractionDetail.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

type AttractionDetailProps = Pick<
	SVSharedCollectionTypeBase,
	| 'id'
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
	| 'meetingFacilities'
	| 'similar'
> &
	LEODetailLayoutProps;

const AttractionDetail = ({
	description,
	region,
	category,
	address,
	phone,
	phoneTollFree,
	email,
	websiteUrl,
	hoursOfOperation,
	tripAdvisor,
	social,
	longitude,
	latitude,
	amenities,
	meetingFacilities,
	sidebarChildren,
	headerChildren,
	accordionTabs,
	className = '',
	similar,
	...otherProps
}: AttractionDetailProps) => {
	const { id } = otherProps;
	const classes = getClasses({
		classes: [
			'leo-detail-attraction',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const headerChildrenEls = (
		<div className={styles['header-content-wrapper']}>
			<HeaderText text={[region?.title, category?.title]} />
			{websiteUrl && <UrlButton url={websiteUrl} />}
		</div>
	);

	const hasContactInfo = address || phone || phoneTollFree || email;

	const sidebarChildrenEls = (
		<div className={styles['sidebar-wrapper']}>
			{hasContactInfo && (
				<div className={styles['contact-wrapper']}>
					<SidebarListingContactDetails
						address={address}
						phone={phone}
						phoneTollFree={phoneTollFree}
						email={email}
					/>
				</div>
			)}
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
			...accordionTabFactory.map({ id, longitude, latitude }),
			...accordionTabFactory.amenities({ amenities }),
			...accordionTabFactory.meetingFacilities({
				meetingFacilities,
			}),
			...accordionTabFactory.similar({ similar }),
		],
		[
			description,
			id,
			longitude,
			latitude,
			amenities,
			meetingFacilities,
			similar,
		],
	);

	return (
		<ErrorBoundary name='Attraction Detail'>
			<LEODetailLayout
				className={classes}
				headerChildren={headerChildren || headerChildrenEls}
				sidebarChildren={sidebarChildren || sidebarChildrenEls}
				accordionTabs={accordionTabs || accordionTabEls}
				defaultOpenAccordionTab='overview'
				favoritesKey='attraction'
				{...otherProps}
			/>
		</ErrorBoundary>
	);
};

export default AttractionDetail;

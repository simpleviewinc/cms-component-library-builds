import React, { useMemo } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import LEODetailLayout, {
	LEODetailLayoutProps,
} from '../layout/LEODetailLayout/LEODetailLayout';
import { accordionTabFactory } from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import TripAdvisorReviews from '../layout/TripAdvisorReviews';
import Socials from '../layout/Socials';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import styles from './LodgingDetail.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

type LodgingDetailProps = Pick<
	SVSharedCollectionTypeBase,
	| 'description'
	| 'address'
	| 'phone'
	| 'phoneTollFree'
	| 'email'
	| 'region'
	| 'category'
	| 'websiteUrl'
	| 'tripAdvisor'
	| 'social'
	| 'longitude'
	| 'latitude'
	| 'amenities'
	| 'meetingFacilities'
	| 'similar'
> &
	LEODetailLayoutProps;

const LodgingDetail = ({
	description,
	region,
	category,
	address,
	phone,
	phoneTollFree,
	email,
	websiteUrl,
	tripAdvisor,
	social,
	longitude,
	latitude,
	amenities,
	meetingFacilities,
	similar,
	sidebarChildren,
	headerChildren,
	accordionTabs,
	className = '',
	...otherProps
}: LodgingDetailProps) => {
	const classes = getClasses({
		classes: ['leo-detail-lodging', ...className.trim().split(' ')],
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
			...accordionTabFactory.meetingFacilities({
				meetingFacilities,
			}),
			...accordionTabFactory.similar({ similar }),
		],
		[
			description,
			longitude,
			latitude,
			amenities,
			meetingFacilities,
			similar,
		],
	);

	return (
		<ErrorBoundary name='Lodging Detail'>
			<LEODetailLayout
				className={classes}
				headerChildren={headerChildren || headerChildrenEls}
				sidebarChildren={sidebarChildren || sidebarChildrenEls}
				accordionTabs={accordionTabs || accordionTabEls}
				defaultOpenAccordionTab='overview'
				favoritesKey='lodging'
				{...otherProps}
			/>
		</ErrorBoundary>
	);
};

export default LodgingDetail;

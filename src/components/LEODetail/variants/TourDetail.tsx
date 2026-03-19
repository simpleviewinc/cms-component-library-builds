import React, { useMemo } from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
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
import SidebarDetail from '../layout/SidebarDetail';
import styles from './TourDetail.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

type TourDetailProps = Pick<
	SVSharedCollectionTypeBase,
	| 'description'
	| 'address'
	| 'phone'
	| 'phoneTollFree'
	| 'email'
	| 'region'
	| 'category'
	| 'websiteUrl'
	| 'duration'
	| 'hoursOfOperation'
	| 'tripAdvisor'
	| 'social'
	| 'longitude'
	| 'latitude'
> &
	LEODetailLayoutProps;

const TourDetail = ({
	description,
	address,
	phone,
	phoneTollFree,
	email,
	region,
	category,
	websiteUrl,
	duration,
	hoursOfOperation,
	tripAdvisor,
	social,
	longitude,
	latitude,
	sidebarChildren,
	headerChildren,
	accordionTabs,
	className = '',
	...otherProps
}: TourDetailProps) => {
	const classes = getClasses({
		classes: ['leo-detail-tour', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const hasContactInfo = address || phone || phoneTollFree || email;

	const headerChildrenEls = (
		<div className={styles['header-content-wrapper']}>
			<HeaderText text={[category?.title, region?.title]} />
			{websiteUrl && <UrlButton url={websiteUrl} />}
		</div>
	);

	const sidebarChildrenEls = (
		<div className={styles['sidebar-wrapper']}>
			<div className={styles['contact-wrapper']}>
				{duration && (
					<SidebarDetail
						className={styles.duration}
						icon={{
							def: faClock,
							className: `${styles.icon}`,
							iconSize: 'md',
						}}
						textProps={{
							variant: 'textSm',
							weight: 'medium',
						}}
					>
						{duration}
					</SidebarDetail>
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
		],
		[description, longitude, latitude],
	);

	return (
		<ErrorBoundary name='Tour Detail'>
			<LEODetailLayout
				className={classes}
				headerChildren={headerChildren || headerChildrenEls}
				sidebarChildren={sidebarChildren || sidebarChildrenEls}
				accordionTabs={accordionTabs || accordionTabEls}
				defaultOpenAccordionTab='overview'
				favoritesKey='tour'
				{...otherProps}
			/>
		</ErrorBoundary>
	);
};

export default TourDetail;

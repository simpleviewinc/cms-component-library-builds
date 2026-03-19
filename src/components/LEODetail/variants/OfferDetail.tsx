import React, { useMemo } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import LEODetailLayout, {
	LEODetailLayoutProps,
} from '../layout/LEODetailLayout/LEODetailLayout';
import { accordionTabFactory } from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import styles from './OfferDetail.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

type OfferDetailProps = Pick<
	SVSharedCollectionTypeBase,
	| 'venue'
	| 'dateRange'
	| 'address'
	| 'phone'
	| 'phoneTollFree'
	| 'email'
	| 'websiteUrl'
	| 'description'
	| 'longitude'
	| 'latitude'
> &
	LEODetailLayoutProps;

const OfferDetail = ({
	venue,
	dateRange,
	address,
	phone,
	phoneTollFree,
	email,
	websiteUrl,
	description,
	longitude,
	latitude,
	sidebarChildren,
	headerChildren,
	accordionTabs,
	className = '',
	...otherProps
}: OfferDetailProps) => {
	const classes = getClasses({
		classes: ['leo-detail-offer', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const hasContactInfo = address || phone || phoneTollFree || email;

	const headerChildrenEls = (
		<div className={styles['header-content-wrapper']}>
			<HeaderText
				text={[
					venue && {
						text: venue.title,
						url: venue.url,
					},
					dateRange && `Valid: ${dateRange}`,
				]}
			/>
			{hasContactInfo && (
				<div
					className={`${styles['show-on-mobile']} ${styles['header-contact']}`}
				>
					<SidebarListingContactDetails
						address={address}
						phone={phone}
						phoneTollFree={phoneTollFree}
						email={email}
					/>
				</div>
			)}
			{websiteUrl && (
				<UrlButton
					url={websiteUrl}
					startIcon={null}
					text='Offer Link'
				/>
			)}
		</div>
	);

	const sidebarChildrenEls = (
		<div className={styles['sidebar-wrapper']}>
			{hasContactInfo && (
				<div className={styles['hide-on-mobile']}>
					<SidebarListingContactDetails
						address={address}
						phone={phone}
						phoneTollFree={phoneTollFree}
						email={email}
					/>
				</div>
			)}
			{websiteUrl && (
				<UrlButton
					className='hide-on-mobile'
					url={websiteUrl}
					startIcon={null}
					useEndIcon
					variant='link'
					text='Offer Link'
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
		<ErrorBoundary name='Offer Detail'>
			<LEODetailLayout
				className={classes}
				headerChildren={headerChildren || headerChildrenEls}
				sidebarChildren={sidebarChildren || sidebarChildrenEls}
				accordionTabs={accordionTabs || accordionTabEls}
				defaultOpenAccordionTab='overview'
				favoritesKey='offer'
				{...otherProps}
			/>
		</ErrorBoundary>
	);
};

export default OfferDetail;

import React, { forwardRef } from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import type { LEODetailVariantType } from './types';
import type { ListingDetailType } from '../../../types/LEO/detail/ListingDetailType';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import buildAccordionTabs from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import TripAdvisorReviews from '../layout/TripAdvisorReviews';
import HoursOpen from '../layout/HoursOpen';
import Socials from '../layout/Socials';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import SidebarDetail from '../layout/SidebarDetail';
import styles from './TourDetail.module.css';

const TourDetail = forwardRef<HTMLDivElement, LEODetailVariantType>(
	function TourDetail(
		{
			data,
			sidebarChildren,
			headerChildren,
			accordionTabs,
			listingsCategoryMap,
			nonLEOListingCategoryMap,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'leo-detail-tour',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const listingData = data as ListingDetailType;
		const headerChildrenEls = (
			<div className={styles['header-content-wrapper']}>
				{listingData.region && listingData.primaryCategory && (
					<HeaderText
						text={[
							listingData.primaryCategory.subcatname,
							listingData.region,
						]}
					/>
				)}
				{listingData.weburl && (
					<UrlButton url={listingData.weburl} />
				)}
			</div>
		);

		const sidebarChildrenEls = (
			<div className={styles['sidebar-wrapper']}>
				<div className={styles['contact-wrapper']}>
					{listingData.duration && (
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
							{listingData.duration}
						</SidebarDetail>
					)}
					<SidebarListingContactDetails
						listingData={listingData}
					/>
				</div>
				{listingData.hoursOfOperation && (
					<HoursOpen
						hoursOfOperation={listingData.hoursOfOperation}
					/>
				)}
				{listingData.tripAdvisor?.rating && (
					<TripAdvisorReviews
						tripAdvisor={listingData.tripAdvisor}
					/>
				)}
				{listingData.social && (
					<Socials socials={listingData.social} />
				)}
				{listingData.weburl && (
					<UrlButton
						className='hide-on-mobile'
						url={listingData.weburl}
						variant='link'
						useEndIcon
					/>
				)}
			</div>
		);

		const accordionTabEls = buildAccordionTabs(
			listingData,
			listingsCategoryMap,
			nonLEOListingCategoryMap,
		);

		return (
			<ErrorBoundary name='Tour Detail'>
				<LEODetailLayout
					ref={ref}
					className={classes}
					leoType='tour'
					data={data}
					headerChildren={headerChildren || headerChildrenEls}
					sidebarChildren={
						sidebarChildren || sidebarChildrenEls
					}
					accordionTabs={accordionTabs || accordionTabEls}
					defaultOpenAccordionTab='overview'
					{...otherProps}
				/>
			</ErrorBoundary>
		);
	},
);

export default TourDetail;

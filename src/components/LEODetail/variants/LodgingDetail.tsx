import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import type { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import type { ListingDetailType } from '../../../types/LEO/detail/ListingDetailType';
import type { ListingCategoryMap } from '../../../types/LEO/LEOSharedTypes';
import type { CategoryMap } from '../../../types/data-types';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import buildAccordionTabs from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import TripAdvisorReviews from '../layout/TripAdvisorReviews';
import Socials from '../layout/Socials';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import styles from './LodgingDetail.module.css';

export type LEOLodgingDetailProps = {
	/**
	 * An object with category IDs grouped into macro-categories for non leo slide types.
	 */
	nonLEOListingCategoryMap?: CategoryMap;
	/**
	 * An object with category IDs grouped into macro-categories for leo slide types.
	 */
	listingsCategoryMap: ListingCategoryMap;
} & Omit<LEODetailLayoutProps, 'leoType'> &
	React.HTMLAttributes<HTMLDivElement>;

const LodgingDetail = forwardRef<HTMLDivElement, LEOLodgingDetailProps>(
	function LodgingDetail(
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
				'leo-detail-lodging',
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
							listingData.region,
							listingData.primaryCategory.subcatname,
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
				<SidebarListingContactDetails
					listingData={listingData}
				/>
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
			<ErrorBoundary name='Lodging Detail'>
				<LEODetailLayout
					ref={ref}
					className={classes}
					leoType='lodging'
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

export default LodgingDetail;

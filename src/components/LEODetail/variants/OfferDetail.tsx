import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import type { LEODetailVariantType } from './types';
import type { OfferDetailType } from '../../../types/LEO/detail/OfferDetailType';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import buildAccordionTabs from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import styles from './OfferDetail.module.css';

const OfferDetail = forwardRef<HTMLDivElement, LEODetailVariantType>(
	function OfferDetail(
		{
			data,
			sidebarChildren,
			headerChildren,
			accordionTabs,
			listingsCategoryMap,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'leo-detail-offer',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const offerData = data as OfferDetailType;
		const headerChildrenEls = (
			<div className={styles['header-content-wrapper']}>
				{offerData.venue && offerData.dateRange && (
					<HeaderText
						text={[
							{
								text: offerData.venue.title,
								url: offerData.venue.url,
							},
							`Valid: ${offerData.dateRange}`,
						]}
					/>
				)}
				<div
					className={`${styles['show-on-mobile']} ${styles['header-contact']}`}
				>
					<SidebarListingContactDetails
						listingData={offerData}
					/>
				</div>
				{offerData.weburl && (
					<UrlButton
						url={offerData.weburl}
						startIcon={null}
						text='Offer Link'
					/>
				)}
			</div>
		);

		const sidebarChildrenEls = (
			<div className={styles['sidebar-wrapper']}>
				<div className={styles['hide-on-mobile']}>
					<SidebarListingContactDetails
						listingData={offerData}
						/>
				</div>
				{offerData.weburl && (
					<UrlButton
						className='hide-on-mobile'
						url={offerData.weburl}
						startIcon={null}
						useEndIcon
						variant='link'
						text='Offer Link'
					/>
				)}
			</div>
		);

		const accordionTabEls = buildAccordionTabs(
			offerData,
			listingsCategoryMap,
		);

		return (
			<ErrorBoundary name='Offer Detail'>
				<LEODetailLayout
					ref={ref}
					className={classes}
					leoType='offer'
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

export default OfferDetail;

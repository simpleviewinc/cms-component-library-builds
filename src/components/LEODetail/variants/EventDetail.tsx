import React, { forwardRef } from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import type { LEODetailVariantType } from './types';
import type { EventDetailType } from '../../../types/LEO/detail/EventDetailType';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import buildAccordionTabs from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import Socials from '../layout/Socials';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import SidebarDetail from '../layout/SidebarDetail';
import SidebarTextDetail from '../layout/SidebarTextDetail';
import styles from './EventDetail.module.css';
import detailStyles from '../LEODetail.module.css';

const EventDetail = forwardRef<HTMLDivElement, LEODetailVariantType>(
	function EventDetail(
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
				'leo-detail-event',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const eventData = data as EventDetailType;
		const headerChildrenEls = (
			<div className={styles['header-content-wrapper']}>
				{eventData.venue && eventData.dateRange && (
					<HeaderText
						text={[
							{
								text: eventData.venue.title,
								url: eventData.venue.url,
							},
							eventData.dateRange,
						]}
					/>
				)}
				{eventData.weburl && (
					<UrlButton url={eventData.weburl} />
				)}
			</div>
		);

		const sidebarChildrenEls = (
			<div className={styles['sidebar-wrapper']}>
				<div className={styles['event-detail-wrapper']}>
					<div
						className={styles['event-text-detail-wrapper']}
					>
						<SidebarTextDetail
							header='Presented By: '
							body={eventData.presentedBy}
							bodyUrl={eventData.weburl}
							headerTextProps={{
								variant: 'textSm',
								weight: 'bold',
							}}
							bodyTextProps={{
								variant: 'textSm',
								weight: 'medium',
							}}
						/>
						<SidebarTextDetail
							header='Price: '
							body={eventData.price}
							headerTextProps={{
								variant: 'textSm',
								weight: 'bold',
							}}
							bodyTextProps={{
								variant: 'textSm',
								weight: 'medium',
							}}
						/>
						<SidebarTextDetail
							header='Recurrence: '
							body={eventData.recurrence}
							headerTextProps={{
								variant: 'textSm',
								weight: 'bold',
							}}
							bodyTextProps={{
								variant: 'textSm',
								weight: 'medium',
							}}
						/>
					</div>
					<div className={detailStyles['contact-wrapper']}>
						{eventData.time && (
							<SidebarDetail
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
								{eventData.time}
							</SidebarDetail>
						)}
						<SidebarListingContactDetails
							listingData={eventData}
						/>
					</div>
				</div>
				{eventData.social && (
					<Socials socials={eventData.social} />
				)}
				{eventData.weburl && (
					<UrlButton
						className='hide-on-mobile'
						url={eventData.weburl}
						variant='link'
						useEndIcon
					/>
				)}
			</div>
		);

		const accordionTabEls = buildAccordionTabs(
			eventData,
			listingsCategoryMap,
			nonLEOListingCategoryMap,
		);

		return (
			<ErrorBoundary name='Event Detail'>
				<LEODetailLayout
					ref={ref}
					className={classes}
					leoType='event'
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

export default EventDetail;

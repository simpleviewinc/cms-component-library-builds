import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import type { ListingDetailType } from '../../../types/LEO/detail/ListingDetailType';
import type { EventDetailType } from '../../../types/LEO/detail/EventDetailType';
import SidebarDetail from './SidebarDetail';
import styles from '../LEODetail.module.css';

export type SidebarListingContactDetailsProps = {
	/**
	 * Data used to populate Sidebar Contact info
	 */
	listingData: ListingDetailType | EventDetailType;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const SidebarListingContactDetails = forwardRef<
	HTMLDivElement,
	SidebarListingContactDetailsProps
>(function SidebarListingContactDetails(
	{ listingData, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'sidebar-listing-contact-details',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Sidebar Listing Contact Details'>
			<address
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{listingData.address && (
					<SidebarDetail
						className={`${styles['contact-info']} ${styles.address}`}
						textProps={{
							variant: 'textSm',
							weight: 'medium',
						}}
						icon={{
							className: `${styles['contact-icon']}`,
							name: 'location-dot',
							appearance: 'regular',
							iconSize: 'md',
						}}
					>
						<a
							className={styles['contact-link']}
							href={`//maps.google.com/maps/?daddr=${listingData.address}`}
						>
							{listingData.address}
						</a>
					</SidebarDetail>
				)}
				{listingData.phone && (
					<SidebarDetail
						className={`${styles['contact-info']} ${styles.phone}`}
						textProps={{
							variant: 'textSm',
							weight: 'medium',
						}}
						icon={{
							className: `${styles['contact-icon']}`,
							name: 'phone',
							appearance: 'regular',
							iconSize: 'md',
						}}
					>
						<span className={styles['phone-numbers']}>
							<a
								className={styles['contact-link']}
								href={`tel:${listingData.phone}`}
							>
								{listingData.phone}
							</a>
							{(listingData as ListingDetailType)
								.tollfree && (
								<span>
									<span className={styles.tollfree}>
										Toll Free:{' '}
									</span>
									<a
										className={
											styles['contact-link']
										}
										href={`tel:${
											(
												listingData as ListingDetailType
											).tollfree
										}`}
									>
										{
											(
												listingData as ListingDetailType
											).tollfree
										}
									</a>
								</span>
							)}
						</span>
					</SidebarDetail>
				)}
				{listingData.email && (
					<SidebarDetail
						className={`${styles['contact-info']} ${styles.email}`}
						textProps={{
							variant: 'textSm',
							weight: 'medium',
						}}
						icon={{
							className: `${styles['contact-icon']}`,
							name: 'envelope',
							appearance: 'regular',
							iconSize: 'md',
						}}
					>
						<a
							className={styles['contact-link']}
							href={`mailto:${listingData.email}`}
						>
							{listingData.email}
						</a>
					</SidebarDetail>
				)}
			</address>
		</ErrorBoundary>
	);
});

export default SidebarListingContactDetails;

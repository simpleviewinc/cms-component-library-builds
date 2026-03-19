import React from 'react';
import {
	faEnvelope,
	faLocationDot,
	faPhone,
} from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import {
	SVComponentWithRef,
	SVSharedCollectionTypeBase,
} from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import SidebarDetail from './SidebarDetail';
import styles from '../LEODetail.module.css';

export type SidebarListingContactDetailsProps = Pick<
	SVSharedCollectionTypeBase,
	'address' | 'phone' | 'phoneTollFree' | 'email'
> &
	SVComponentWithRef<'address'>;

const SidebarListingContactDetails = ({
	address,
	phone,
	phoneTollFree,
	email,
	className = '',
	ref,
	...otherProps
}: SidebarListingContactDetailsProps) => {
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
				{address && (
					<SidebarDetail
						className={`${styles['contact-info']} ${styles.address}`}
						textProps={{
							variant: 'textSm',
							weight: 'medium',
						}}
						icon={{
							def: faLocationDot,
							className: `${styles['contact-icon']}`,
							iconSize: 'md',
						}}
					>
						<a
							className={styles['contact-link']}
							href={`//maps.google.com/maps/?daddr=${address}`}
						>
							{address}
						</a>
					</SidebarDetail>
				)}
				{phone && (
					<SidebarDetail
						className={`${styles['contact-info']} ${styles.phone}`}
						textProps={{
							variant: 'textSm',
							weight: 'medium',
						}}
						icon={{
							def: faPhone,
							className: `${styles['contact-icon']}`,
							iconSize: 'md',
						}}
					>
						<span className={styles['phone-numbers']}>
							<a
								className={styles['contact-link']}
								href={`tel:${phone}`}
							>
								{phone}
							</a>
							{phoneTollFree && (
								<span>
									<span className={styles.tollfree}>
										Toll Free:{' '}
									</span>
									<a
										className={
											styles['contact-link']
										}
										href={`tel:${phoneTollFree}`}
									>
										{phoneTollFree}
									</a>
								</span>
							)}
						</span>
					</SidebarDetail>
				)}
				{email && (
					<SidebarDetail
						className={`${styles['contact-info']} ${styles.email}`}
						textProps={{
							variant: 'textSm',
							weight: 'medium',
						}}
						icon={{
							def: faEnvelope,
							className: `${styles['contact-icon']}`,
							iconSize: 'md',
						}}
					>
						<a
							className={styles['contact-link']}
							href={`mailto:${email}`}
						>
							{email}
						</a>
					</SidebarDetail>
				)}
			</address>
		</ErrorBoundary>
	);
};

export default SidebarListingContactDetails;

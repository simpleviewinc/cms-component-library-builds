import React, { useMemo } from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import LEODetailLayout, {
	LEODetailLayoutProps,
} from '../layout/LEODetailLayout/LEODetailLayout';
import { accordionTabFactory } from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import Socials from '../layout/Socials';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import SidebarDetail from '../layout/SidebarDetail';
import SidebarTextDetail from '../layout/SidebarTextDetail';
import styles from './EventDetail.module.css';
import detailStyles from '../LEODetail.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

type EventDetailProps = Pick<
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
	| 'presentedBy'
	| 'recurrence'
	| 'time'
	| 'social'
> & {
	price?: string;
} & LEODetailLayoutProps;

const EventDetail = ({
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
	presentedBy,
	recurrence,
	time,
	social,
	price,
	sidebarChildren,
	headerChildren,
	accordionTabs,
	className = '',
	...otherProps
}: EventDetailProps) => {
	const classes = getClasses({
		classes: ['leo-detail-event', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const headerChildrenEls = (
		<div className={styles['header-content-wrapper']}>
			<HeaderText
				text={[
					venue && {
						text: venue.title,
						url: venue.url,
					},
					dateRange,
				]}
			/>
			{websiteUrl && <UrlButton url={websiteUrl} />}
		</div>
	);

	const sidebarChildrenEls = (
		<div className={styles['sidebar-wrapper']}>
			<div className={styles['event-detail-wrapper']}>
				<div className={styles['event-text-detail-wrapper']}>
					<SidebarTextDetail
						header='Presented By: '
						body={presentedBy}
						bodyUrl={websiteUrl}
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
						body={price}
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
						body={recurrence}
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
					{time && (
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
							{time}
						</SidebarDetail>
					)}
					<SidebarListingContactDetails
						address={address}
						phone={phone}
						phoneTollFree={phoneTollFree}
						email={email}
					/>
				</div>
			</div>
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
		<ErrorBoundary name='Event Detail'>
			<LEODetailLayout
				className={classes}
				headerChildren={headerChildren || headerChildrenEls}
				sidebarChildren={sidebarChildren || sidebarChildrenEls}
				accordionTabs={accordionTabs || accordionTabEls}
				defaultOpenAccordionTab='overview'
				favoritesKey='event'
				{...otherProps}
			/>
		</ErrorBoundary>
	);
};

export default EventDetail;

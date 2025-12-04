import React, { forwardRef } from 'react';
import { faAngleRight } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { EventType } from '../../../types/LEO/EventType';
import DateComponent from '../../Date';
import Link, { WrapLink } from '../../Link';
import { Text } from '../../Text';
import Icon from '../../Icon';
import styles from '../LEOSlide.module.css';

type EventSlideProps = Omit<LEOSlideLayoutProps, 'leoType'> & {
	buyTicketsLabel?: string;
	ticketUpgradesUrl?: string;
	ticketUpgradesLabel?: string;
};

const EventSlide = forwardRef<HTMLDivElement, EventSlideProps>(
	function EventSlide(
		{
			data,
			heading,
			imageAspectRatio,
			buyTicketsLabel,
			ticketUpgradesUrl = undefined,
			ticketUpgradesLabel,
			className = '',
			...otherProps
		},
		ref,
	) {
		const typedData = data as EventType;
		const classes = getClasses({
			classes: [
				'leo-slide-event',
				'event',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const buyTicketsButtonText = buyTicketsLabel || 'Buy Tickets';
		const ticketUpgradesButtonText =
			ticketUpgradesLabel || 'Ticket Upgrades';
		const contentLeft = !!typedData.nextDate && (
			<DateComponent
				className={styles['date-sticker-left']}
				variant='stickerVertical'
				sizeVariant='lg'
				date={typedData.nextDate}
			/>
		);
		const stickerContent = !!typedData.nextDate && (
			<DateComponent
				className={styles['date-sticker']}
				variant='sticker'
				date={typedData.nextDate}
			/>
		);
		const listing = (() => {
			if (typedData.listing)
				return (
					<WrapLink
						className={styles.location}
						link={
							typedData.listing.url
								? {
										url: typedData.listing.url,
								  }
								: null
						}
					>
						<Text
							variant='textSm'
							weight='medium'
						>
							{typedData.listing.title}
						</Text>
					</WrapLink>
				);
			if (typedData.host)
				return (
					<WrapLink
						className={styles.location}
						link={
							typedData.host.url
								? {
										url: typedData.host.url,
								  }
								: null
						}
					>
						<Text
							variant='textSm'
							weight='medium'
						>
							{typedData.host.title}
						</Text>
					</WrapLink>
				);
			if (typedData.location)
				return (
					<Text
						className={styles.location}
						variant='textSm'
						weight='medium'
					>
						{typedData.location}
					</Text>
				);
			if (typedData.hostname)
				return (
					<Text
						className={styles.location}
						variant='textSm'
						weight='medium'
					>
						{typedData.hostname}
					</Text>
				);
			return null;
		})();

		return (
			<LEOSlideLayout
				ref={ref}
				className={classes}
				data={data}
				leoType='event'
				imageAspectRatio={imageAspectRatio}
				heading={heading}
				contentLeft={contentLeft}
				stickerContent={stickerContent}
				{...otherProps}
			>
				{listing}

				{!!typedData.categories?.length &&
					!!typedData.categories?.[0]?.catname && (
						<Text
							className={styles.category}
							variant='textSm'
							weight='medium'
						>
							{typedData.categories[0].catname}
						</Text>
					)}

				{((!!typedData.linkUrl && !!typedData.ticketmaster) ||
					!!ticketUpgradesUrl) && (
					<footer className={styles['buttons-row']}>
						{!!typedData.linkUrl &&
							!!typedData.ticketmaster && (
								<Link
									className={
										styles['buy-tickets-button']
									}
									to={{
										url: typedData.linkUrl,
										target: '_blank',
									}}
									size='small'
									variant='primary'
								>
									{buyTicketsButtonText}
								</Link>
							)}

						{!!ticketUpgradesUrl && (
							<Link
								className={
									styles['ticket-upgrades-button']
								}
								to={{
									url: ticketUpgradesUrl,
									target: '_blank',
								}}
								size='medium'
								variant='link'
							>
								{ticketUpgradesButtonText}
								<Icon
									def={faAngleRight}
									iconSize='sm'
								/>
							</Link>
						)}
					</footer>
				)}
			</LEOSlideLayout>
		);
	},
);

export default EventSlide;

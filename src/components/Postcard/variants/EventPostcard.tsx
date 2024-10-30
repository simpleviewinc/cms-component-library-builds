import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent } from '../../../types/shared';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import { Text } from '../../Text';
import DateComponent from '../../Date';
import { WrapLink } from '../../Link';
import styles from './EventPostcard.module.css';

export type EventPostcardProps = SVComponent &
	Omit<PostcardLayoutProps, 'slideType'> &
	React.HTMLAttributes<HTMLElement>;

const EventPostcard = forwardRef<HTMLDivElement, EventPostcardProps>(
	function EventPostcard(
		{ data, heading, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['postcard-event', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const stickerContent = !!data.nextDate && (
			<DateComponent
				className={styles['date-sticker']}
				variant='stickerVertical'
				sizeVariant='sm'
				date={data.nextDate}
			/>
		);

		return (
			<PostcardLayout
				ref={ref}
				className={classes}
				data={data}
				slideType='event'
				heading={heading}
				contentLeft={stickerContent}
				{...otherProps}
			>
				<div className={styles['text-content']}>
					{!!data?.venue?.title && (
						<WrapLink
							className={styles['venue-wrapper']}
							link={
								data.venue.url
									? { url: data.venue.url }
									: null
							}
						>
							<Text
								variant='textSm'
								weight='medium'
								className={styles.venue}
							>
								{data.venue.title}
							</Text>
						</WrapLink>
					)}
					{!!data?.cat?.title && (
						<Text
							variant='textSm'
							weight='medium'
							className={styles.subcat}
						>
							{data.cat.title}
						</Text>
					)}
				</div>
			</PostcardLayout>
		);
	},
);

export default EventPostcard;

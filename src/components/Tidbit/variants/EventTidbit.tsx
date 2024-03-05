import React, { forwardRef } from 'react';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import DateRange from '../../DateRange';
import styles from '../Tidbit.module.css';
import { WrapLink } from '../../Link';

const EventTidbit = forwardRef<HTMLElement, TidbitLayoutTemplateProps>(
	function EventsTidbit(
		{
			data,
			heading = 2,
			sizeVariant,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['event', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const metaTextTitle = (data.startDate || data.endDate) && (
			<div className={styles['tidbit-meta']}>
				<DateRange
					startDate={
						data.startDate
							? new Date(data.startDate)
							: undefined
					}
					endDate={
						data.endDate
							? new Date(data.endDate)
							: undefined
					}
				/>
			</div>
		);

		let metaTextBody;

		if (data.venue) {
			if (data.venue.url) {
				metaTextBody = (
					<WrapLink link={{ url: data.venue.url }}>
						{data.venue.title}
					</WrapLink>
				);
			} else {
				metaTextBody = data.venue.title;
			}
		};

		return (
			<TidbitLayoutTemplate
				className={classes}
				data={data}
				heading={heading}
				metaTextTitle={metaTextTitle}
				metaTextBody={metaTextBody}
				sizeVariant={sizeVariant}
				ref={ref}
				{...otherProps}
			/>
		);
	},
);

export default EventTidbit;

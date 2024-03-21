import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import DateRange from '../../DateRange';
import styles from '../Cover.module.css';
import { WrapLink } from '../../Link';

const EventCover = forwardRef<HTMLElement, CoverLayoutTemplateProps>(
	function EventCover(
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
			classes: ['cover-event', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<CoverLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				sizeVariant={sizeVariant}
				stickerType='date'
				stickerTitle={
					data.nextDate && `${new Date(data.nextDate)}`
				}
				{...otherProps}
				className={classes}
			>
				{!!data.venue && (
					<WrapLink
						link={
							data.venue.url
								? { url: data.venue.url }
								: undefined
						}
					>
						<Text
							className={styles.venue}
							variant={
								sizeVariant === 'sm'
									? 'textSm'
									: 'textMd'
							}
							weight='medium'
						>
							{data.venue.title}
						</Text>
					</WrapLink>
				)}

				{(!!data.startDate || !!data.endDate) && (
					<Text
						variant={
							sizeVariant === 'sm' ? 'textSm' : 'textMd'
						}
						weight='medium'
					>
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
					</Text>
				)}
			</CoverLayoutTemplate>
		);
	},
);

export default EventCover;

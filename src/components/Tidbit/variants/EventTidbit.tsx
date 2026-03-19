import React from 'react';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import DateRange from '../../DateRange';
import { WrapLink } from '../../Link';
import styles from '../Tidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface EventTidbitProps
	extends TidbitLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'startDate' | 'endDate' | 'venue'
		> {}

const EventTidbit = ({
	heading = 2,
	className = '',
	startDate,
	endDate,
	venue,
	ref,
	...otherProps
}: EventTidbitProps) => {
	const classes = getClasses({
		classes: ['event', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<TidbitLayoutTemplate
			className={classes}
			heading={heading}
			metaTextTitle={
				(startDate || endDate) && (
					<div className={styles['tidbit-meta']}>
						<DateRange
							startDate={startDate}
							endDate={endDate}
						/>
					</div>
				)
			}
			metaTextBody={
				venue &&
				(venue.url ? (
					<WrapLink
						link={{ url: venue.url }}
						className={styles.venue}
					>
						{venue.title}
					</WrapLink>
				) : (
					venue.title
				))
			}
			ref={ref}
			{...otherProps}
		/>
	);
};

export default EventTidbit;

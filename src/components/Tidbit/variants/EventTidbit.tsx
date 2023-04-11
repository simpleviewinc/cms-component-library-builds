import React, { forwardRef } from 'react';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import DateRange from '../../DateRange';
import styles from '../Tidbit.module.css';

export type EventTidbitProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const EventTidbit = forwardRef<
	HTMLElement,
	EventTidbitProps
>(function EventsTidbit(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['event', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const hasDates = !!data.startDate || !!data.endDate;

	return (
		<article
			className={classes}
			ref={ref}
			{...otherProps}
		>
			<div className={styles.tidbit}>
				{!!data.isDTN && (
					<Text
						as='span'
						variant='slideSponsored'
						className={styles['tidbit-sponsored']}
					>
						Sponsored
					</Text>
				)}

				{hasDates && (
					<div className={styles['tidbit-meta']}>
						<DateRange
							startDate={
								data.startDate
									? new Date(
											data.startDate,
										)
									: undefined
							}
							endDate={
								data.endDate
									? new Date(
											data.endDate,
										)
									: undefined
							}
						/>
					</div>
				)}

				<Text
					className={styles['tidbit-primary']}
					as={`h${heading}`}
					variant={`heading${heading}`}
				>
					<WrapLink link={data.link}>
						{data.title}
					</WrapLink>
				</Text>

				{!!data.venue && (
					<Text
						as='span'
						variant='slideMeta'
						className={styles['tidbit-meta']}
					>
						{data.venue.title}
					</Text>
				)}

				{!!data.description && (
					<Text
						as='p'
						variant='slideBody'
						className={styles['tidbit-description']}
					>
						{data.description}
					</Text>
				)}
			</div>
		</article>
	);
});

export default EventTidbit;
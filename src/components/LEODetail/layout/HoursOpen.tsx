import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponentWithRef } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import styles from '../LEODetail.module.css';

export type HoursOpenProps = {
	hoursOfOperation: {
		days: string;
		hours: string;
	}[];
} & SVComponentWithRef;

const HoursOpen = ({
	hoursOfOperation,
	className = '',
	ref,
	...otherProps
}: HoursOpenProps) => {
	const classes = getClasses({
		classes: ['hours-open', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Hours Open'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<div className={styles.days}>
					{hoursOfOperation?.length > 0 &&
						hoursOfOperation.map((days) => (
							<span
								key={days.days}
								className={styles.day}
							>
								{days.days}
							</span>
						))}
				</div>
				<div className={styles.hours}>
					{hoursOfOperation?.length > 0 &&
						hoursOfOperation.map((days) => (
							<span
								key={`${days.days} - ${days.hours}`}
								className={styles.hours}
							>
								{days.hours}
							</span>
						))}
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default HoursOpen;

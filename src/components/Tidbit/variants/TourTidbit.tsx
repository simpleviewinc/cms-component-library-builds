import React, { forwardRef } from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import Icon from '../../Icon';
import styles from '../Tidbit.module.css';

const TourTidbit = forwardRef<HTMLElement, TidbitLayoutTemplateProps>(
	function TourTidbit(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['tour', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const metaTextBody = data.time_range && (
			<span className={styles['tidbit-time-range']}>
				<Icon
					def={faClock}
					iconSize='sm'
				/>
				<span>{data.time_range}</span>
			</span>
		);

		return (
			<TidbitLayoutTemplate
				className={classes}
				data={data}
				heading={heading}
				metaTextBody={metaTextBody}
				ref={ref}
				{...otherProps}
			/>
		);
	},
);

export default TourTidbit;

import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import Icon from '../../Icon';
import styles from '../Tidbit.module.css';

const TourTidbit = forwardRef<HTMLElement, TidbitLayoutTemplateProps>(
	function TourTidbit(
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
			classes: ['tour', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const metaTextBody = data.time_range && (
			<span className={styles['tidbit-time-range']}>
				<Icon
					appearance='regular'
					iconSize='sm'
					name='clock'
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
				sizeVariant={sizeVariant}
				ref={ref}
				{...otherProps}
			/>
		);
	},
);

export default TourTidbit;

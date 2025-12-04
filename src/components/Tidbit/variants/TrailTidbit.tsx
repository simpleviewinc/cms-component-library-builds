import React, { forwardRef } from 'react';
import { faCircleSmall } from '@fortawesome/pro-solid-svg-icons';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import DifficultySticker from '../../DifficultySticker';
import styles from '../Tidbit.module.css';

const TrailTidbit = forwardRef<HTMLElement, TidbitLayoutTemplateProps>(
	function TrailTidbit(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['trail', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const metaTextTitle = data.difficulty && (
			<DifficultySticker
				className={styles['tidbit-difficulty']}
				level={data.difficulty}
				startIcon={faCircleSmall}
			/>
		);

		return (
			<TidbitLayoutTemplate
				className={classes}
				data={data}
				heading={heading}
				metaTextTitle={metaTextTitle}
				ref={ref}
				{...otherProps}
			/>
		);
	},
);

export default TrailTidbit;

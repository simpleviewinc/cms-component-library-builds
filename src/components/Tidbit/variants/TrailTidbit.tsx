import React, { forwardRef } from 'react';
import TidbitLayoutTemplate, { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import Icon from '../../Icon';
import DifficultySticker from '../../DifficultySticker';
import styles from '../Tidbit.module.css';

const TrailTidbit = forwardRef<HTMLElement, TidbitLayoutTemplateProps>(
	function TrailTidbit(
		{ data, heading = 2, sizeVariant, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['trail', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const metaTextTitle = data.difficulty && (
			<DifficultySticker className={styles['tidbit-difficulty']} level={data.difficulty} />
		);

		// const metaTextTitle = data.difficulty && (
		// 	<span className={styles['tidbit-difficulty']}>
		// 		<Icon
		// 			appearance='solid'
		// 			iconSize='xs'
		// 			widthType='fixed'
		// 			name='circle'
		// 		/>
		// 		<span>{data.difficulty}</span>
		// 	</span>
		// );

		return (
			<TidbitLayoutTemplate
				className={classes}
				data={data}
				heading={heading}
				metaTextTitle={metaTextTitle}
				sizeVariant={sizeVariant}
				ref={ref}
				{...otherProps}
			/>
		);
	},
);

export default TrailTidbit;
import React from 'react';
import { faCircleSmall } from '@fortawesome/pro-solid-svg-icons';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import DifficultySticker from '../../DifficultySticker';
import styles from '../Tidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface TrailTidbitProps
	extends TidbitLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'difficulty'> {}

const TrailTidbit = ({
	heading = 2,
	className = '',
	difficulty,
	ref,
	...otherProps
}: TrailTidbitProps) => {
	const classes = getClasses({
		classes: ['trail', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<TidbitLayoutTemplate
			className={classes}
			heading={heading}
			metaTextTitle={
				difficulty && (
					<DifficultySticker
						className={styles['tidbit-difficulty']}
						level={difficulty}
						startIcon={faCircleSmall}
					/>
				)
			}
			ref={ref}
			{...otherProps}
		/>
	);
};

export default TrailTidbit;

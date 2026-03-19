import React from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import Icon from '../../Icon';
import styles from '../Tidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface TourTidbitProps
	extends TidbitLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'duration'> {}

const TourTidbit = ({
	heading = 2,
	className = '',
	duration,
	ref,
	...otherProps
}: TourTidbitProps) => {
	const classes = getClasses({
		classes: ['tour', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<TidbitLayoutTemplate
			className={classes}
			heading={heading}
			metaTextBody={
				duration && (
					<span className={styles['tidbit-time-range']}>
						<Icon
							def={faClock}
							iconSize='sm'
						/>
						<span>{duration}</span>
					</span>
				)
			}
			ref={ref}
			{...otherProps}
		/>
	);
};

export default TourTidbit;

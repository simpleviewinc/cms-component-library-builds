import React from 'react';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import styles from '../Tidbit.module.css';

export interface DefaultTibitProps extends TidbitLayoutTemplateProps {
	subtitle?: string;
}

const DefaultTidbit = ({
	heading = 2,
	className = '',
	subtitle,
	ref,
	...otherProps
}: DefaultTibitProps) => {
	const classes = getClasses({
		classes: ['slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<TidbitLayoutTemplate
			className={classes}
			heading={heading}
			metaTextTitle={subtitle}
			ref={ref}
			{...otherProps}
		/>
	);
};

export default DefaultTidbit;

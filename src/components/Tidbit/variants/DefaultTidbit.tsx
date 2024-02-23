import React, { forwardRef } from 'react';
import TidbitLayoutTemplate, { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import styles from '../Tidbit.module.css';

const DefaultTidbit = forwardRef<HTMLElement, TidbitLayoutTemplateProps>(
	function DefaultTidbit(
		{ data, heading = 2, sizeVariant, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const metaTextTitle = data.subtitle && data.subtitle;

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

export default DefaultTidbit;
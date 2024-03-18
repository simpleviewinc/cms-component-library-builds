import React, { forwardRef } from 'react';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import styles from '../Tidbit.module.css';

const BlogTidbit = forwardRef<HTMLElement, TidbitLayoutTemplateProps>(
	function BlogTidbit(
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
			classes: ['blog', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const metaTextTitle = data.cats?.length && data.cats[0].title;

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

export default BlogTidbit;

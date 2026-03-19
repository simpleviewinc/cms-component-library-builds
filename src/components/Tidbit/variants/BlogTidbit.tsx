import React from 'react';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import styles from '../Tidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface BlogTidbitProps
	extends TidbitLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'category'> {}

const BlogTidbit = ({
	heading = 2,
	className = '',
	category,
	ref,
	...otherProps
}: BlogTidbitProps) => {
	const classes = getClasses({
		classes: ['blog', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<TidbitLayoutTemplate
			className={classes}
			heading={heading}
			metaTextTitle={category?.title}
			ref={ref}
			{...otherProps}
		/>
	);
};

export default BlogTidbit;

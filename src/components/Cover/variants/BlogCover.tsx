import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import styles from '../Cover.module.css';

const BlogCover = forwardRef<HTMLElement, CoverLayoutTemplateProps>(
	function BlogCover(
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
			classes: ['cover-blog', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<CoverLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				sizeVariant={sizeVariant}
				stickerType='blog'
				stickerTitle={data.cats && data.cats[0].title}
				{...otherProps}
				className={classes}
			/>
		);
	},
);

export default BlogCover;

import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import styles from '../Cover.module.css';
import { Text } from '../../Text';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface BlogCoverProps
	extends CoverLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'category'> {}

const BlogCover = ({
	heading = 2,
	className = '',
	category,
	ref,
	...otherProps
}: BlogCoverProps) => {
	const classes = getClasses({
		classes: ['cover-blog', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CoverLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				category && (
					<Text
						className={styles['cover-header-tag']}
						variant='textXs'
						weight='medium'
					>
						{category.title}
					</Text>
				)
			}
			{...otherProps}
			className={classes}
		/>
	);
};
export default BlogCover;

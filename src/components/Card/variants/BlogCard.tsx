import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import LineClamp from '../../LineClamp';
import styles from '../Card.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface BlogCardProps
	extends CardLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'category' | 'teaser'> {}

const BlogCard = ({
	category,
	teaser,
	heading = 2,
	className = '',
	ref,
	...otherProps
}: BlogCardProps) => {
	const classes = getClasses({
		classes: ['card-blog', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CardLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				category && (
					<Text
						className={styles['card-header-tag']}
						variant='textXs'
						weight='medium'
					>
						{category.title}
					</Text>
				)
			}
			{...otherProps}
			className={classes}
		>
			{teaser && (
				<LineClamp maxLine={3}>
					<Text
						className={styles.teaser}
						variant='bodySm'
						weight='medium'
						{...injectDangerousHtml(teaser)}
					/>
				</LineClamp>
			)}
		</CardLayoutTemplate>
	);
};
export default BlogCard;

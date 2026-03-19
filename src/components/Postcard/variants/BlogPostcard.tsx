import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import LineClamp from '../../LineClamp';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from './BlogPostcard.module.css';

export interface BlogPostcardProps
	extends PostcardLayoutProps,
		Pick<SVSharedCollectionTypeBase, 'category' | 'teaser'> {}

const BlogPostcard = ({
	heading = 2,
	className = '',
	category,
	teaser,
	ref,
	...otherProps
}: BlogPostcardProps) => {
	const classes = getClasses({
		classes: [
			'blog',
			'postcard-blog',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			subtitle={
				category && (
					<Text
						className={styles.subtitle}
						variant='textSm'
						weight='medium'
					>
						{category.title}
					</Text>
				)
			}
			heading={heading}
			{...otherProps}
		>
			{teaser && (
				<div className={styles['text-content']}>
					<LineClamp maxLine={3}>
						<Text
							className={styles.teaser}
							variant='bodySm'
							weight='medium'
							{...injectDangerousHtml(teaser)}
						/>
					</LineClamp>
				</div>
			)}
		</PostcardLayout>
	);
};

export default BlogPostcard;

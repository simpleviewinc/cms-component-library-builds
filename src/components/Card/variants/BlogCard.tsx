import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import LineClamp from '../../LineClamp';
import styles from '../Card.module.css';

const BlogCard = forwardRef<HTMLElement, CardLayoutTemplateProps>(
	function BlogCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['card-blog', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				stickerType={data.cats?.length ? 'blog' : 'none'}
				stickerTitle={
					data.cats?.length ? data.cats[0].title : undefined
				}
				{...otherProps}
				className={classes}
			>
				{!!data.teaser?.trim().length && (
					<LineClamp maxLine={3}>
						<Text
							className={styles.description}
							variant='bodySm'
							weight='medium'
						>
							{data.teaser}
						</Text>
					</LineClamp>
				)}
			</CardLayoutTemplate>
		);
	},
);

export default BlogCard;

import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent } from '../../../types/shared';
import { Text } from '../../Text';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import LineClamp from '../../LineClamp';
import styles from './BlogPostcard.module.css';

export type BlogPostcardProps = SVComponent &
	Omit<PostcardLayoutProps, 'slideType'> &
	React.HTMLAttributes<HTMLElement>;

const BlogPostcard = forwardRef<HTMLDivElement, BlogPostcardProps>(
	function BlogPostcard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['postcard-blog', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const subtitle = !!data.cats?.[0].title && (
			<Text
				className={styles.subtitle}
				variant='textSm'
				weight='medium'
			>
				{data.cats?.[0].title}
			</Text>
		);

		return (
			<PostcardLayout
				ref={ref}
				className={classes}
				data={data}
				slideType='blog'
				subtitle={subtitle}
				heading={heading}
				{...otherProps}
			>
				<div className={styles['text-content']}>
					{!!data.teaser && (
						<LineClamp maxLine={3}>
							<Text
								className={styles.teaser}
								variant='bodySm'
								weight='medium'
							>
								{data.teaser}
							</Text>
						</LineClamp>
					)}
				</div>
			</PostcardLayout>
		);
	},
);

export default BlogPostcard;

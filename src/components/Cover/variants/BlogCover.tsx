import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
// eslint-disable-next-line import/no-named-default
import styles from '../Cover.module.css';

export type BlogCardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const BlogCard = forwardRef<HTMLElement, BlogCardProps>(
	function BlogCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['cover-blog', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<article
				className={classes}
				ref={ref}
				aria-labelledby={`${data._id}_title`}
				{...otherProps}
			>
				{!!data.isDTN && (
					<Text
						as='span'
						variant='slideSponsored'
						className={styles.sponsored}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['cover-inner']}>
					<SlideMedia
						asset={{
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
							altText: data.asset.altText,
						}}
						type={data.asset.type}
						link={data.link}
					/>

					<div className={styles.details}>
						<header className={styles['cover-header']}>
							{!!data.cats?.length && (
								<Text
									as='span'
									variant='slideMeta'
								>
									{data.cats[0].title}
								</Text>
							)}

							<Text
								className={styles['cover-title']}
								id={`${data._id}_title`}
								as={`h${heading}`}
								variant='slideTitle'
							>
								{data.title}
							</Text>
						</header>
					</div>
				</div>
			</article>
		);
	},
);

export default BlogCard;

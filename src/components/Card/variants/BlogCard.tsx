import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
// eslint-disable-next-line import/no-named-default
import styles from '../Card.module.css';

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
			classes: ['card-blog', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<article
				className={classes}
				ref={ref}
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

				<div className={styles['card-inner']}>
					<div className={styles.details}>
						<header className={styles['card-header']}>
							{!!data.cats?.length && (
								<Text
									as='span'
									variant='slideMeta'
								>
									{data.cats[0].title}
								</Text>
							)}

							<Text
								className={styles['card-title']}
								as={`h${heading}`}
								variant='slideTitle'
							>
								<WrapLink
									link={data.link}
									className={styles['card-link']}
								>
									{data.title}
								</WrapLink>
							</Text>
						</header>

						{!!data.teaser?.trim().length && (
							<Text
								className={styles.description}
								variant='slideBody'
							>
								{data.teaser}
							</Text>
						)}
					</div>

					<SlideMedia
						asset={{
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
						}}
						type={data.asset.type}
					/>
				</div>
			</article>
		);
	},
);

export default BlogCard;

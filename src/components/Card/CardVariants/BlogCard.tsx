import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
// eslint-disable-next-line import/no-named-default
import { default as SVDate } from '../../Date';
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
			classes: ['card', 'slide', ...className.trim().split(' ')],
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
						className={`${styles['minor-text']} ${styles.sponsored}`}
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
									className={styles['minor-text']}
								>
									{data.cats
										.map((cat) => cat.title)
										.join(', ')}
								</Text>
							)}

							<Text
								className={styles['card-title']}
								as={`h${heading}`}
								variant={`heading${heading}`}
							>
								<WrapLink link={data.link}>
									{data.title}
								</WrapLink>
							</Text>

							{!!data.publishDate && (
								<SVDate
									className={styles['minor-text']}
									date={new Date(data.publishDate)}
									format='MMM d yyyy'
								/>
							)}
						</header>

						{!!data.teaser?.trim().length && (
							<Text className={styles.description}>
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
						link={data.link}
					/>
				</div>
			</article>
		);
	},
);

export default BlogCard;

import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { CategoryType } from '../types';
import { Text } from '../../Text';
import SlideMedia, { AssetType } from '../../SlideMedia';
import { WrapLink, LinkAsset } from '../../Link';
import Date from '../../Date';
import styles from '../Card.module.css';

export type BlogCardProps = {
	data: {
		asset: AssetType;
		title: string;
		link?: LinkAsset;
		primaryCategory?: CategoryType;
		publishDate?: Date;
		description?: string;
		sponsored?: boolean;
	};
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
				{!!data.sponsored && (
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
							{!!data.primaryCategory && (
								<Text
									as='span'
									className={styles['minor-text']}
								>
									{data.primaryCategory.name}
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
								<Date
									className={styles['minor-text']}
									date={data.publishDate}
									format='MMM d yyyy'
								/>
							)}
						</header>

						{!!data.description?.trim().length && (
							<Text className={styles.description}>
								{data.description}
							</Text>
						)}
					</div>

					<SlideMedia
						asset={data.asset}
						link={data.link}
					/>
				</div>
			</article>
		);
	},
);

export default BlogCard;

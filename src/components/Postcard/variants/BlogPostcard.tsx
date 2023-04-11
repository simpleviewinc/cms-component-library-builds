import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
// eslint-disable-next-line import/no-named-default
import { default as SVDate } from '../../Date';
import styles from '../Postcard.module.css';
import { useTruncateText } from '../../../hooks/useTruncateText';
import { PostcardVariants, aspectRatios } from '../Postcard.types';

export type BlogPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	variant: keyof typeof PostcardVariants;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const BlogPostcard = forwardRef<HTMLElement, BlogPostcardProps>(
	function BlogPostcard(
		{ data, heading = 2, className = '', variant, ...otherProps },
		ref,
	) {
		const { truncatedText: text, ref: textRef } = useTruncateText(
			data.teaser?.trim() || '',
			{
				limit: [
					{ limit: 80, breakpoint: 0 },
					{ limit: 150, breakpoint: 300 },
				],
				useEllipsis: true,
			},
		);
		const classes = getClasses({
			classes: ['postcard-blog', ...className.trim().split(' ')],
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
						className={`${styles['minor-text']} ${styles.sponsored}`}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['postcard-inner']}>
					<div className={styles.details}>
						<header className={styles['postcard-header']}>
							{!!data.cats?.length && (
								<Text
									as='span'
									variant='slideMeta'
								>
									{data.cats[0].title}
								</Text>
							)}
							<Text
								className={styles['postcard-title']}
								as={`h${heading}`}
								variant='slideTitle'
							>
								<WrapLink link={data.link}>
									{data.title}
								</WrapLink>
							</Text>
							{!!data.publishDate && (
								<SVDate
									className={styles['minor-text']}
									date={new Date(data.publishDate)}
									format='MMMM dd, yyyy'
								/>
							)}
						</header>
						{!!text && (
							<Text
								variant='slideBody'
								ref={textRef}
							>
								{text}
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
						aspectRatio={aspectRatios[variant]}
					/>
				</div>
			</article>
		);
	},
);

export default BlogPostcard;

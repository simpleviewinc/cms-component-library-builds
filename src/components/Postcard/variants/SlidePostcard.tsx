import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import styles from '../Postcard.module.css';
import { useTruncateText } from '../../../hooks/useTruncateText';

export type SlidePostcardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const SlidePostcard = forwardRef<HTMLElement, SlidePostcardProps>(
	function SlidePostcard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const { truncatedText: text, ref: textRef } = useTruncateText(
			data.description?.trim() || '',
			{
				limit: [
					{ limit: 80, breakpoint: 0 },
					{ limit: 150, breakpoint: 300 },
				],
				useEllipsis: true,
			},
		);
		const classes = getClasses({
			classes: ['postcard-slide', ...className.trim().split(' ')],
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

				<div className={styles['postcard-inner']}>
					<div className={styles.details}>
						{data.asset.type === 'video' && (
							<Text variant='slideMeta'>
								{data.subtitle}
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
						{!!text && (
							<Text
								className={styles.description}
								variant='slideBody'
								ref={textRef}
							>
								{text}
							</Text>
						)}
					</div>

					<SlideMedia
						asset={{
							id: data.asset._id,
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
							altText: data.asset.altText || data.title,
							videoSource:
								data.asset.type === 'video'
									? data.asset.videourl
									: undefined,
							videoAltText:
								data.asset.type === 'video'
									? data.asset.altText
									: undefined,
						}}
						type={data.asset.type}
						link={data.link}
					/>
				</div>
			</article>
		);
	},
);

export default SlidePostcard;

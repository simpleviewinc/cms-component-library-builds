import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia, { AssetType } from '../../SlideMedia';
import { WrapLink, LinkAsset } from '../../Link';
import styles from '../Card.module.css';

export type SlideCardProps = {
	data: {
		asset: AssetType;
		title: string;
		link?: LinkAsset;
		description?: string;
		sponsored?: boolean;
	};
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const SlideCard = forwardRef<HTMLElement, SlideCardProps>(
	function SlideCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: className.trim().split(' '),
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
						<Text
							className={styles['card-title']}
							as={`h${heading}`}
							variant={`heading${heading}`}
						>
							<WrapLink link={data.link}>
								{data.title}
							</WrapLink>
						</Text>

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

export default SlideCard;

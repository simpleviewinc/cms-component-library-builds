import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithChildrenAndRef,
	SVSharedCollectionTypeBase,
} from '../../../types/shared';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import SlideMedia from '../../SlideMedia';
import PhotoCredit from '../../PhotoCredit';
import styles from '../Card.module.css';

export type CardLayoutTemplateProps = Pick<
	SVSharedCollectionTypeBase,
	| 'title'
	| 'link'
	| 'heading'
	| 'id'
	| 'asset'
	| 'favoritesKey'
	| 'hasTripBuilder'
	| 'sponsored'
	| 'sticker'
	| 'credit'
	| 'photoCredit'
	| 'hidePhotoCreditIcon'
> &
	SVComponentWithChildrenAndRef<'article'>;

const CardLayoutTemplate = ({
	asset,
	id,
	link,
	title,
	favoritesKey,
	sponsored,
	hasTripBuilder,
	heading = 2,
	className = '',
	sticker,
	credit = undefined,
	photoCredit = true,
	hidePhotoCreditIcon = false,
	children,
	ref,
	...otherProps
}: CardLayoutTemplateProps) => {
	const classes = getClasses({
		classes: [
			credit !== undefined ? 'photo-credit' : '',
			asset?.type === 'video' ? 'default-video' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<article
			className={classes}
			ref={ref}
			{...otherProps}
		>
			{sponsored && (
				<Text
					as='span'
					variant='textXs'
					weight='medium'
					className={styles.sponsored}
				>
					Sponsored
				</Text>
			)}
			<div className={styles['card-inner']}>
				<div className={styles.details}>
					{photoCredit && credit && credit !== '' && (
						<PhotoCredit
							className={styles['card-photo-tag']}
							hideIcon={hidePhotoCreditIcon}
							variant='contained'
							title={credit}
						/>
					)}
					{sticker}
					<Text
						className={styles['card-title']}
						as={`h${heading}`}
						variant='textMd'
						weight='semibold'
					>
						<WrapLink
							link={link}
							className={styles['card-link']}
						>
							{title}
						</WrapLink>
					</Text>
					{children}
				</div>
				{asset && (
					<SlideMedia
						className={styles['card-img-cont']}
						asset={asset}
						favBtnPadding={28}
						hasTripBuilder={hasTripBuilder}
						favoritesData={
							id && favoritesKey
								? {
										type: favoritesKey,
										id,
								  }
								: undefined
						}
					/>
				)}
			</div>
		</article>
	);
};

export default CardLayoutTemplate;

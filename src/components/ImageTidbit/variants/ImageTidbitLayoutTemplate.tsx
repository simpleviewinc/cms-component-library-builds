import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithChildrenAndRef,
	SVSharedCollectionTypeBase,
} from '../../../types/shared';
import SlideMedia from '../../SlideMedia';
import DateComponent from '../../Date';
import { Text, TextStyleVariants } from '../../Text';
import { WrapLink } from '../../Link';
import styles from '../ImageTidbit.module.css';

export type ImageTidbitLayoutTemplateProps = Pick<
	SVSharedCollectionTypeBase,
	| 'title'
	| 'link'
	| 'heading'
	| 'id'
	| 'favoritesKey'
	| 'asset'
	| 'nextDate'
	| 'hasTripBuilder'
> & {
	/**
	 * Determines the size of the title, which will be larger for nav items
	 */
	titleSize?: keyof typeof TextStyleVariants;
} & SVComponentWithChildrenAndRef<'article'>;

const ImageTidbitLayoutTemplate = ({
	id,
	title,
	link,
	asset,
	nextDate,
	favoritesKey,
	hasTripBuilder,
	heading = 2,
	titleSize = 'textLg',
	children,
	className = '',
	ref,
	...otherProps
}: ImageTidbitLayoutTemplateProps) => {
	const classes = getClasses({
		classes: ['image-tidbit', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<article
			className={classes}
			ref={ref}
			{...otherProps}
		>
			<div className={styles['content-wrapper']}>
				<WrapLink
					className={styles['title-wrapper']}
					link={link}
				>
					<Text
						className={styles.title}
						as={`h${heading}`}
						variant={titleSize}
						weight='semibold'
					>
						{title}
					</Text>
				</WrapLink>
				{children}
			</div>
			<div className={styles['image-wrapper']}>
				{nextDate && (
					<DateComponent
						className={styles['date-sticker']}
						variant='stickerVertical'
						date={nextDate}
					/>
				)}
				{asset && (
					<SlideMedia
						asset={asset}
						aspectRatio={[1, 1]}
						favBtnPadding={8}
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

export default ImageTidbitLayoutTemplate;

import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import {
	ImageType,
	SVSharedCollectionTypeBase,
	SVComponentWithChildrenAndRef,
} from '../../../types/shared';
import { WrapLink } from '../../Link';
import ListingMedia from '../../ListingMedia';
import { Text } from '../../Text';
import ErrorBoundary from '../../ErrorBoundary';
import styles from '../LEOSlide.module.css';

export type LEOSlideLayoutProps = Pick<
	SVSharedCollectionTypeBase,
	| 'title'
	| 'id'
	| 'hasTripBuilder'
	| 'link'
	| 'heading'
	| 'favoritesKey'
> & {
	/**
	 * Array of transformed image assets in ImageType format
	 */
	assets: ImageType[];
	/**
	 * Component or information displayed to the left of the image when in the large variant.
	 */
	contentLeft?: React.ReactNode;
	/**
	 * Component or information displayed to the right of the children and title content when in the large variant.
	 */
	contentRight?: React.ReactNode;
	/**
	 * A sticker, such as a date or difficulty, that sits above the children in the large variant and shifts it's placement higher when in small variant or when the large variant viewport has a mobile viewport.
	 */
	stickerContent?: React.ReactNode;
} & SVComponentWithChildrenAndRef &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The `LEOSlideLayout` component handles the layout of the LEO Slides.
 */
const LEOSlideLayout = ({
	id,
	title,
	link,
	assets,
	contentLeft,
	contentRight,
	stickerContent,
	favoritesKey,
	hasTripBuilder,
	heading = 2,
	className = '',
	children,
	...otherProps
}: LEOSlideLayoutProps) => {
	const classes = getClasses({
		classes: ['leo-slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	return (
		<ErrorBoundary name='LEO Slide'>
			<div
				className={classes}
				{...otherProps}
			>
				<div className={styles['flex-wrapper']}>
					<div className={styles['content-wrapper']}>
						{stickerContent && (
							<span className={styles.sticker}>
								{stickerContent}
							</span>
						)}
						<WrapLink
							className={styles['slide-wraplink']}
							link={link}
						>
							<Text
								as={`h${heading}`}
								className={styles.title}
							>
								{title}
							</Text>
						</WrapLink>
						<div className={styles.content}>{children}</div>
					</div>
					{contentRight && (
						<div className={styles['content-right']}>
							{contentRight}
						</div>
					)}
				</div>
				<div className={styles['image-wrapper']}>
					{contentLeft && (
						<span className={styles['left-content']}>
							{contentLeft}
						</span>
					)}
					{assets.length > 0 && (
						<ListingMedia
							className={styles.media}
							assets={assets}
							favBtnPadding={16}
							favoritesData={
								id && favoritesKey
									? {
											type: favoritesKey,
											id,
									  }
									: undefined
							}
							link={link}
							hasTripBuilder={hasTripBuilder}
						/>
					)}
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default LEOSlideLayout;

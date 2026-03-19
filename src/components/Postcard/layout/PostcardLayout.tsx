import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import {
	SVSharedCollectionTypeBase,
	SVComponentWithChildrenAndRef,
} from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import SlideMedia from '../../SlideMedia';
import PhotoCredit from '../../PhotoCredit';
import styles from './PostcardLayout.module.css';

export type PostcardLayoutProps = Pick<
	SVSharedCollectionTypeBase,
	| 'title'
	| 'link'
	| 'heading'
	| 'id'
	| 'credit'
	| 'asset'
	| 'favoritesKey'
	| 'hasTripBuilder'
	| 'sponsored'
	| 'hidePhotoCreditIcon'
> & {
	/**
	 * Tuple to set the aspect ratio, `[width, height]`
	 */
	imageAspectRatio?: [number, number];
	/**
	 * Determines if the photo credit should be displayed
	 */
	hidePhotoCredit?: boolean;
	/**
	 * Component or information displayed to the left of the image when in the large variant.
	 */
	contentLeft?: React.ReactNode;
	/**
	 * Component or information displayed to displaay on top of the picture.
	 */
	stickerOverlay?: React.ReactNode;
	/**
	 * Subtitle displayed
	 */
	subtitle?: React.ReactNode;
} & SVComponentWithChildrenAndRef;

/**
 * The `PostcardLayout` component handles the layout of the Postcards.
 */
const PostcardLayout = ({
	id,
	title,
	link,
	credit,
	asset,
	favoritesKey,
	hasTripBuilder,
	sponsored,
	heading = 3,
	hidePhotoCredit = false,
	hidePhotoCreditIcon = false,
	contentLeft,
	stickerOverlay: pictureContent,
	subtitle,
	className = '',
	children,
	ref,
	...args
}: PostcardLayoutProps) => {
	const classes = getClasses({
		classes: ['postcard-layout', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='PostcardLayout'>
			<div
				ref={ref}
				className={classes}
				{...args}
			>
				{sponsored && (
					<Text
						as='span'
						variant='textMd'
						className={styles.sponsored}
					>
						Sponsored
					</Text>
				)}
				<div className={styles['postcard-inner']}>
					<div className={styles['content-wrapper']}>
						{subtitle && <div>{subtitle}</div>}
						{title && (
							<WrapLink
								link={link || undefined}
								className={styles['slide-wraplink']}
							>
								<Text
									className={styles.title}
									as={`h${heading}`}
									variant='textMd'
									weight='semibold'
								>
									{title}
								</Text>
							</WrapLink>
						)}
						<div className={styles.content}>{children}</div>
						{!hidePhotoCredit && credit && (
							<PhotoCredit
								variant='uncontained'
								hideIcon={hidePhotoCreditIcon}
								title={credit}
							/>
						)}
					</div>
					<div className={styles['image-wrapper']}>
						{!!pictureContent && (
							<div className={styles['picture-content']}>
								{pictureContent}
							</div>
						)}
						{!hidePhotoCredit && credit && (
							<PhotoCredit
								variant='contained'
								hideIcon={hidePhotoCreditIcon}
								title={credit}
							/>
						)}
						{asset && (
							<SlideMedia
								className={styles.media}
								asset={asset}
								aspectRatio={[100, 125]}
								favBtnPadding={12}
								favoritesData={
									id && favoritesKey
										? {
												type: favoritesKey,
												id,
										  }
										: undefined
								}
								aria-label={title}
								hasTripBuilder={hasTripBuilder}
							/>
						)}
					</div>

					{!!contentLeft && (
						<WrapLink
							className={styles['content-left']}
							link={link || undefined}
						>
							{contentLeft}
						</WrapLink>
					)}
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default PostcardLayout;

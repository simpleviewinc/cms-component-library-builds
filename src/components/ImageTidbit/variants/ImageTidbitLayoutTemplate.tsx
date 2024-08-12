import React, { forwardRef } from 'react';
import * as DataTypes from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithChildren,
	HeadingType,
} from '../../../types/shared';
import SlideMedia from '../../SlideMedia';
import DateComponent from '../../Date';
import { Text, TextStyleVariants } from '../../Text';
import { WrapLink } from '../../Link';
import styles from '../ImageTidbit.module.css';

export type ImageTidbitLayoutTemplateProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * Determines the heading tag in the card's content section.
	 */
	heading?: HeadingType;
	/**
	 * Determines the size of the title, which will be larger for nav items
	 */
	titleSize?: keyof typeof TextStyleVariants;
	/**
	 * An option for the Default slide variant to hide or display the photo credit.
	 */
	hidePhotoCredit?: boolean;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLElement>;

const ImageTidbitLayoutTemplate = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function ImageTidbitLayoutTemplate(
	{
		data,
		heading = 2,
		titleSize = 'textLg',
		children,
		className = '',
		...otherProps
	},
	ref,
) {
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
					link={data.link}
				>
					<Text
						className={styles.title}
						as={`h${heading}`}
						variant={titleSize}
						weight='semibold'
					>
						{data.title}
					</Text>
				</WrapLink>
				{children}
			</div>
			<div className={styles['image-wrapper']}>
				{data.nextDate && (
					<DateComponent
						className={styles['date-sticker']}
						variant='stickerHorizontal'
						date={data.nextDate}
					/>
				)}
				<SlideMedia
					asset={{
						id: data.asset._id,
						defaultSource: {
							imageUrl: data.asset.thumbnail,
						},
					}}
					aspectRatio={[1, 1]}
					type={data.asset.type}
					favBtnPadding={8}
					hasTripBuilder={data.hasTripBuilder}
					favoritesData={
						data.recid
							? {
									type: data.type,
									id: data.recid,
							  }
							: undefined
					}
				/>
			</div>
		</article>
	);
});

export default ImageTidbitLayoutTemplate;

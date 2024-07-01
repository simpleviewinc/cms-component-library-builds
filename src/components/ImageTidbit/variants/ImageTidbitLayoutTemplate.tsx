import React, { forwardRef } from 'react';
import * as DataTypes from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithChildren,
	HeadingType,
} from '../../../types/shared';
import SlideMedia from '../../SlideMedia';
import DateComponent from '../../Date';
import { Text } from '../../Text';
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
	 * Determines the the size of the ImageTidbit.
	 */
	sizeVariant?: 'sm' | 'md';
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
		sizeVariant = 'sm',
		children,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'image-tidbit',
			sizeVariant,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const eventImageAspectRatio: [number, number] =
		sizeVariant === 'sm' ? [100, 64] : [125, 87];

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
						variant={
							sizeVariant === 'sm'
								? 'textLg'
								: 'displayXs'
						}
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
						sizeVariant={sizeVariant}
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
					aspectRatio={
						data.nextDate ? eventImageAspectRatio : [1, 1]
					}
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

import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { GenerateSourcesProps } from '../../../hooks';
import PostcardLayout from '../layout/PostcardLayout';
import styles from '../Postcard.module.css';

export type MediaGalleryPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	assetFormat: Omit<GenerateSourcesProps, 'asset'>;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const MediaGalleryPostcard = forwardRef<
	HTMLElement,
	MediaGalleryPostcardProps
>(function MediaGalleryPostcard(
	{ data, heading = 2, assetFormat, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'postcard-media-gallery',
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
			<PostcardLayout
				data={data}
				heading={heading}
				slideType='mediagallery'
				hasTripBuilder={data.hasTripBuilder || false}
				showPhotoCredit
				assetFormat={assetFormat}
			>
				{/* detials */}
			</PostcardLayout>
		</article>
	);
});

export default MediaGalleryPostcard;

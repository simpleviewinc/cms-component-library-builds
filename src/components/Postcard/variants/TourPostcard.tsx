import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import PostcardLayout from '../layout/PostcardLayout';
import { GenerateSourcesProps } from '../../../hooks';
import styles from '../Postcard.module.css';

export type TourPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	assetFormat: Omit<GenerateSourcesProps, 'asset'>;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const TourPostcard = forwardRef<HTMLElement, TourPostcardProps>(
	function TourPostcard(
		{
			data,
			heading = 2,
			assetFormat,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['postcard-tour', ...className.trim().split(' ')],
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
					slideType='tour'
					hasTripBuilder={data.hasTripBuilder || false}
					showPhotoCredit
					assetFormat={assetFormat}
				>
					{/* detials */}
				</PostcardLayout>
			</article>
		);
	},
);

export default TourPostcard;
